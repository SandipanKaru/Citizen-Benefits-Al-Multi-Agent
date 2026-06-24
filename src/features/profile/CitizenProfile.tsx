import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { User, ShieldCheck, MapPin, Briefcase, GraduationCap, Users, Heart } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';

export const CitizenProfile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  if (!user) return null;

  const fields = [
    { icon: <User className="w-4 h-4 text-primary" />, label: 'Full Name', value: user.fullName, key: 'fullName' },
    { icon: <MapPin className="w-4 h-4 text-secondary" />, label: 'State / Region', value: user.state, key: 'state' },
    { icon: <Briefcase className="w-4 h-4 text-purple-500" />, label: 'Occupation', value: user.occupation, key: 'occupation' },
    { icon: <GraduationCap className="w-4 h-4 text-amber-500" />, label: 'Education Level', value: user.education, key: 'education' },
    { icon: <Users className="w-4 h-4 text-teal-500" />, label: 'Dependents', value: String(user.dependents), key: 'dependents' },
    { icon: <Heart className="w-4 h-4 text-danger" />, label: 'Disability Status', value: user.disabilityStatus, key: 'disabilityStatus' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">Citizen Profile</h2>
        <p className="text-xs text-slate-400">Your data powers AI eligibility matching and scheme recommendations</p>
      </div>

      {/* Profile Card */}
      <GlassCard className="border border-primary/20 bg-primary/5 dark:bg-primary/10">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
            {user.fullName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h3 className="text-base font-bold">{user.fullName}</h3>
            <span className="text-[10px] text-slate-400 font-mono block">Profile CB-9081-WB &bull; {user.category} Category &bull; Age {user.age}</span>
            <span className="text-[10px] text-primary font-semibold">Annual Income: ₹{user.income.toLocaleString()}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map(f => (
            <div key={f.key} className="space-y-1">
              <label className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
                {f.icon}
                <span>{f.label}</span>
              </label>
              <input
                className="w-full border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-2.5 rounded-lg text-xs outline-none text-slate-800 dark:text-slate-100"
                defaultValue={f.value}
                onBlur={(e) => {
                  updateProfile({
                    [f.key]: f.key === 'dependents' ? Number(e.target.value) || 0 : e.target.value
                  });
                }}
              />
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Identity Verification Grid */}
      <GlassCard className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2">
          Identity Verification Status
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Aadhaar Card', verified: user.verifiedAadhaar, id: 'XXXX XXXX 9081' },
            { label: 'PAN Card', verified: user.verifiedPAN, id: 'ASDKP9081K' },
            { label: 'Income Certificate', verified: user.verifiedIncomeCert, id: 'INC/2026/WB' },
          ].map(doc => (
            <div key={doc.label} className={`p-4 rounded-xl border flex items-center gap-3 ${
              doc.verified
                ? 'border-success/30 bg-success/5 dark:bg-success/10'
                : 'border-danger/30 bg-danger/5 dark:bg-danger/10'
            }`}>
              <ShieldCheck className={`w-5 h-5 shrink-0 ${doc.verified ? 'text-success' : 'text-danger'}`} />
              <div>
                <span className="text-xs font-bold block">{doc.label}</span>
                <span className="text-[9px] text-slate-400 font-mono">{doc.verified ? doc.id : 'Not Uploaded'}</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};
