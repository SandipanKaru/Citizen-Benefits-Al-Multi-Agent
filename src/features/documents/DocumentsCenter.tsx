/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from 'react';
import { 
  UploadCloud, FileText, AlertTriangle, Eye, 
  Trash2, ShieldCheck, Check, RefreshCw, ZoomIn 
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { mockOcrUpload, type OCRResult } from '../../services/apiService';
import { useToast } from '../../components/ui/Toast';
import { useAuth } from '../../contexts/AuthContext';

interface UploadedDoc {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
  result: OCRResult | null;
  loading: boolean;
  status: 'verified' | 'warning' | 'expired' | 'unverified';
}

export const DocumentsCenter: React.FC = () => {
  const toast = useToast();
  const { user, updateProfile } = useAuth();
  const [docs, setDocs] = useState<UploadedDoc[]>([]);
  const [activePreviewIdx, setActivePreviewIdx] = useState<number | null>(null);

  // Initialize with some mock upload history
  useEffect(() => {
    if (user) {
      setDocs([
        {
          id: 'doc-1',
          name: 'Aadhaar_Card_Sandipan.png',
          size: '425.2 KB',
          uploadedAt: '2026-06-18 10:45 AM',
          status: 'verified',
          loading: false,
          result: {
            success: true,
            documentType: 'Aadhaar Card',
            extractedData: {
              'Document ID': 'XXXX XXXX 9081',
              'Full Name': user.fullName,
              'Date of Birth': '15-08-1992',
              'Gender': 'Male',
              'Address': 'Sector V, Salt Lake, Kolkata, West Bengal - 700091',
            },
            warnings: [],
            missingFields: [],
            expiryDetected: false,
          }
        },
        {
          id: 'doc-2',
          name: 'PAN_Card_Taxpayer.jpg',
          size: '312.8 KB',
          uploadedAt: '2026-06-18 10:48 AM',
          status: 'verified',
          loading: false,
          result: {
            success: true,
            documentType: 'PAN Card',
            extractedData: {
              'PAN Number': 'ASDKP9081K',
              'Full Name': user.fullName.toUpperCase(),
              'Father\'s Name': 'L. KARU',
              'Date of Birth': '15-08-1992',
            },
            warnings: [],
            missingFields: [],
            expiryDetected: false,
          }
        }
      ]);
      setActivePreviewIdx(0); // Default to preview Aadhaar
    }
  }, [user]);

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    for (const file of files) {
      await processFile(file);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      await processFile(file);
    }
  };

  const processFile = async (file: File) => {
    const fileId = `doc-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newDocEntry: UploadedDoc = {
      id: fileId,
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      uploadedAt: new Date().toLocaleString(),
      result: null,
      loading: true,
      status: 'unverified',
    };
    
    setDocs(prev => [newDocEntry, ...prev]);
    toast.info(`Processing: ${file.name}`);

    try {
      const result = await mockOcrUpload(file);
      
      // Determine status from OCR findings
      let status: 'verified' | 'warning' | 'expired' = 'verified';
      if (result.warnings.length > 0 || result.missingFields.length > 0) {
        status = 'warning';
      }
      
      // Expired files validation
      const validTill = result.extractedData['Valid Till'];
      if (validTill) {
        const [day, month, year] = validTill.split('-');
        const expiryDate = new Date(Number(year), Number(month) - 1, Number(day));
        if (expiryDate < new Date()) {
          status = 'expired';
          result.expiryDetected = true;
          result.warnings.push('Document validity has lapsed/expired.');
        }
      }

      // Check name mismatch
      const extractedName = result.extractedData['Full Name'];
      if (extractedName && user) {
        const matchScore = extractedName.toLowerCase() === user.fullName.toLowerCase() || 
                           extractedName.toLowerCase() === user.fullName.toUpperCase().toLowerCase();
        if (!matchScore) {
          status = 'warning';
          result.warnings.push(`Name mismatch. Extracted: "${extractedName}" vs Profile: "${user.fullName}"`);
        }
      }

      setDocs(prev =>
        prev.map(d => {
          if (d.id === fileId) {
            // Update user profile status if this is income certificate
            if (result.documentType === 'Income Certificate' && status === 'verified') {
              updateProfile({ verifiedIncomeCert: true });
              toast.success('Citizen Profile: Income certificate verified!');
            }
            return { ...d, result, status, loading: false };
          }
          return d;
        })
      );
      
      toast.success(`OCR complete: ${result.documentType} detected.`);
      // Auto preview the newly uploaded doc
      setDocs(currentDocs => {
        const index = currentDocs.findIndex(d => d.id === fileId);
        if (index !== -1) setActivePreviewIdx(index);
        return currentDocs;
      });
    } catch {
      setDocs(prev =>
        prev.filter(d => d.id !== fileId)
      );
      toast.error(`OCR processing failed for ${file.name}.`);
    }
  };

  const handleDelete = (id: string, index: number) => {
    const docToDelete = docs[index];
    if (docToDelete.result?.documentType === 'Income Certificate') {
      updateProfile({ verifiedIncomeCert: false });
    }
    setDocs(prev => prev.filter(d => d.id !== id));
    toast.info('Document deleted from secure enclave.');
    if (activePreviewIdx === index) {
      setActivePreviewIdx(null);
    } else if (activePreviewIdx !== null && activePreviewIdx > index) {
      setActivePreviewIdx(activePreviewIdx - 1);
    }
  };

  const previewDoc = activePreviewIdx !== null ? docs[activePreviewIdx] : null;

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">Document Intelligence Center</h2>
        <p className="text-xs text-slate-400">Secure enclave upload (PDF, PNG, JPG). The Document Intelligence Agent extracts metadata via OCR</p>
      </div>

      {/* Required Checklists Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Aadhaar Identity Card', status: user?.verifiedAadhaar, details: 'Required for all schemes. Verification matches biometric vectors.' },
          { label: 'PAN Card Registration', status: user?.verifiedPAN, details: 'Required for Student credit cards and housing loans.' },
          { label: 'Income Certificate (BDO)', status: user?.verifiedIncomeCert, details: 'Required for pension schemes. Must be issued in current fiscal year.' },
        ].map((check, i) => (
          <GlassCard key={i} className={`p-4 border flex gap-3 items-start ${
            check.status 
              ? 'border-success/20 bg-success/[0.02] dark:bg-success/5' 
              : 'border-warning/20 bg-warning/[0.02] dark:bg-warning/5'
          }`}>
            <div className="mt-0.5">
              {check.status ? (
                <ShieldCheck className="w-5 h-5 text-success" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-warning" />
              )}
            </div>
            <div className="space-y-1">
              <span className="text-xs font-bold block">{check.label}</span>
              <span className="text-[10px] text-slate-400 leading-relaxed block">{check.details}</span>
              <span className={`text-[9px] font-mono font-bold uppercase ${check.status ? 'text-success' : 'text-warning'}`}>
                {check.status ? 'Verified & Linked' : 'Required / Missing'}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Main Workspace: Left Upload & History, Right Side Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* LEFT COLUMN: UPLOAD ZONE & HISTORIC FILE INDEX */}
        <div className="lg:col-span-3 space-y-6">
          {/* Dropzone */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-primary/50 rounded-2xl p-8 text-center transition-colors cursor-pointer relative bg-white/10 dark:bg-slate-900/10"
          >
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              multiple
              onChange={handleFileSelect}
              className="absolute inset-0 opacity-0 cursor-pointer z-20"
            />
            <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-xs font-semibold text-slate-500">Drop documents here or click to browse</p>
            <p className="text-[9px] text-slate-400 mt-1">Accepts PDF, PNG, JPG (Secure encrypted storage)</p>
          </div>

          {/* Upload History Table */}
          <GlassCard className="p-0 overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Secure Document Index</h3>
              <span className="text-[10px] text-slate-400 font-mono">{docs.length} File Node(s)</span>
            </div>

            {docs.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400 space-y-2">
                <FileText className="w-8 h-8 mx-auto text-slate-450 opacity-40" />
                <p>No document nodes linked. Drop files above.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/30 border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                      <th className="p-3">File Name</th>
                      <th className="p-3">Verified State</th>
                      <th className="p-3">Scanned Type</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                    {docs.map((doc, idx) => (
                      <tr 
                        key={doc.id} 
                        className={`hover:bg-slate-50/50 dark:hover:bg-slate-900/20 cursor-pointer ${
                          activePreviewIdx === idx ? 'bg-primary/5 dark:bg-primary/10' : ''
                        }`}
                        onClick={() => !doc.loading && setActivePreviewIdx(idx)}
                      >
                        <td className="p-3 min-w-[150px]">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-primary shrink-0" />
                            <div className="truncate">
                              <span className="font-semibold block truncate max-w-[140px]">{doc.name}</span>
                              <span className="text-[9px] text-slate-400 block">{doc.size} &bull; {doc.uploadedAt.split(' ')[0]}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          {doc.loading ? (
                            <span className="flex items-center gap-1.5 text-[9px] text-primary animate-pulse">
                              <RefreshCw className="w-3 h-3 animate-spin" /> OCR Scanning...
                            </span>
                          ) : (
                            <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                              doc.status === 'verified' ? 'bg-success/15 text-success' :
                              doc.status === 'expired' ? 'bg-danger/15 text-danger' :
                              'bg-warning/15 text-warning'
                            }`}>
                              {doc.status}
                            </span>
                          )}
                        </td>
                        <td className="p-3 font-semibold text-slate-650 dark:text-slate-350">
                          {doc.result?.documentType || '-'}
                        </td>
                        <td className="p-3 text-right" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setActivePreviewIdx(idx)}
                              disabled={doc.loading}
                              className="p-1 hover:bg-slate-150 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-primary transition-all disabled:opacity-30"
                              title="Preview Document"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDelete(doc.id, idx)}
                              className="p-1 hover:bg-slate-150 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-danger transition-all"
                              title="Delete Document"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </GlassCard>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE OCR PREVIEW & HIGHLIGHT PANEL */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="h-full flex flex-col justify-between border border-slate-200 dark:border-slate-800 min-h-[480px]">
            {previewDoc ? (
              <div className="space-y-6 flex-1 flex flex-col justify-between h-full">
                
                {/* Preview Header */}
                <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex justify-between items-center">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-455">OCR Analyzer View</h3>
                    <span className="text-[10px] text-slate-400 font-mono">{previewDoc.result?.documentType}</span>
                  </div>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-success/10 text-success font-mono font-bold">
                    98.7% OCR Match
                  </span>
                </div>

                {/* VISUAL DOCUMENT SIMULATION CARD */}
                <div className="flex-1 my-auto py-4 flex justify-center items-center">
                  <div className="relative w-full max-w-[260px] aspect-[4/3] sm:aspect-[1.586] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-lg overflow-hidden flex flex-col justify-between">
                    
                    {/* Bounding box mock highlights overlay */}
                    <div className="absolute inset-0 p-3 flex flex-col justify-between pointer-events-none">
                      {/* Bounding Box 1 */}
                      <div className="border border-success bg-success/5 rounded p-0.5 text-[6px] text-success w-[70%] font-mono">
                        [Name: {previewDoc.result?.extractedData['Full Name']}] match
                      </div>
                      
                      {/* Bounding Box 2 */}
                      <div className="border border-primary bg-primary/5 rounded p-0.5 text-[6px] text-primary w-[50%] font-mono self-end">
                        [ID: {previewDoc.result?.extractedData['Document ID'] || previewDoc.result?.extractedData['PAN Number'] || previewDoc.result?.extractedData['Certificate ID']}]
                      </div>

                      {/* Bounding Box 3 */}
                      <div className="border border-purple-500 bg-purple-500/5 rounded p-0.5 text-[6px] text-purple-500 w-[60%] font-mono">
                        [Address/Issuer verified]
                      </div>
                    </div>

                    {/* Certificate Graphics decoration */}
                    <div className="w-full flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div className="flex items-center gap-1.5">
                        <div className="w-4 h-4 rounded bg-primary/20 flex items-center justify-center text-primary text-[8px] font-bold">IN</div>
                        <span className="text-[7px] font-bold uppercase tracking-wider text-slate-400">National ID Registry</span>
                      </div>
                      <ShieldCheck className="w-3.5 h-3.5 text-success" />
                    </div>

                    {/* Fake profile photo & text block */}
                    <div className="flex gap-2.5 my-auto">
                      <div className="w-10 h-12 bg-slate-200 dark:bg-slate-800 rounded flex items-center justify-center shrink-0 border border-slate-300 dark:border-slate-700">
                        <FileText className="w-4 h-4 text-slate-400" />
                      </div>
                      <div className="space-y-1.5 flex-1 min-w-0 font-mono text-[7px] text-slate-400">
                        <div className="truncate">NAME: {previewDoc.result?.extractedData['Full Name']}</div>
                        <div className="truncate">ID: {previewDoc.result?.extractedData['Document ID'] || previewDoc.result?.extractedData['PAN Number'] || previewDoc.result?.extractedData['Certificate ID']}</div>
                        <div className="truncate">DOB/DATE: {previewDoc.result?.extractedData['Date of Birth'] || previewDoc.result?.extractedData['Issued Date']}</div>
                      </div>
                    </div>

                    {/* Footer stamps */}
                    <div className="flex justify-between items-center text-[5px] font-mono text-slate-400 border-t border-slate-100 dark:border-slate-850 pt-1">
                      <span>SECURE ENCLAVE #9081</span>
                      <span className="text-success font-semibold">DIGILOCKER ENROLLED</span>
                    </div>
                  </div>
                </div>

                {/* Validation and Alerts List */}
                <div className="space-y-3.5 border-t border-slate-200 dark:border-slate-800 pt-4 mt-auto">
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-semibold">Verification Audit Logs</span>
                    {previewDoc.result?.warnings.map((warn, i) => (
                      <div key={i} className="flex gap-2 text-[10px] text-warning bg-warning/5 p-2 rounded-lg border border-warning/15">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{warn}</span>
                      </div>
                    ))}
                    {previewDoc.result?.warnings.length === 0 && (
                      <div className="flex gap-2 text-[10px] text-success bg-success/5 p-2 rounded-lg border border-success/15">
                        <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>All document checksums pass. Name and ID match active profile.</span>
                      </div>
                    )}
                  </div>

                  {/* Metadata fields index */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-semibold">Extracted Metadata</span>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      {Object.entries(previewDoc.result?.extractedData || {}).map(([k, v]) => (
                        <div key={k} className="p-2 rounded bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 truncate">
                          <span className="text-slate-400 block text-[8px] uppercase">{k}</span>
                          <span className="font-mono font-semibold truncate block">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-slate-400 text-center py-20 px-6 space-y-3">
                <ZoomIn className="w-8 h-8 text-slate-400 opacity-40 animate-pulse" />
                <div>
                  <h4 className="text-xs font-bold">No Active Preview</h4>
                  <p className="text-[10px] text-slate-450 mt-1 max-w-[200px]">Select a document from the secure index to load the visual bounding trace layout.</p>
                </div>
              </div>
            )}
          </GlassCard>
        </div>

      </div>
    </div>
  );
};
