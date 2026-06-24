import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Context Providers
import { ThemeProvider } from './contexts/ThemeContext';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { AgentProvider } from './contexts/AgentContext';
import { ToastProvider } from './components/ui/Toast';

// Component Imports (Named imports to match exports)
import { LandingPage } from './features/landing/LandingPage';
import { Login } from './features/landing/Login';
import { Register } from './features/landing/Register';
import { ForgotPassword } from './features/landing/ForgotPassword';
import { About } from './features/landing/About';
import { Resources } from './features/landing/Resources';
import { Contact } from './features/landing/Contact';
import { Dashboard } from './features/dashboard/Dashboard';
import { AIControlCenter } from './features/control-center/AIControlCenter';
import { AIWorkspace } from './features/workspace/AIWorkspace';
import { CitizenProfile } from './features/profile/CitizenProfile';
import { GovernmentSchemes } from './features/schemes/GovernmentSchemes';
import { ExplainableAI } from './features/schemes/ExplainableAI';
import { DocumentsCenter } from './features/documents/DocumentsCenter';
import { ApplicationBuilder } from './features/builder/ApplicationBuilder';
import { ApplicationTracker } from './features/tracker/ApplicationTracker';
import { KnowledgeCenter } from './features/knowledge/KnowledgeCenter';
import { FraudDetectionCenter } from './features/fraud/FraudDetectionCenter';
import { NotificationsCenter } from './features/notifications/NotificationsCenter';
import { SettingsCenter } from './features/settings/SettingsCenter';
import { NotFound } from './features/landing/NotFound';
import { AppLayout } from './components/layout/AppLayout';

function App() {
  return (
    <ThemeProvider>
      <AccessibilityProvider>
        <LanguageProvider>
          <AuthProvider>
            <AgentProvider>
              <ToastProvider>
                <Router>
                  <Routes>
                    {/* Public landing routes */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/resources" element={<Resources />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />

                    {/* Authenticated routes wrapped with layout */}
                    <Route element={<AppLayout />}>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/control-center" element={<AIControlCenter />} />
                      <Route path="/workspace" element={<AIWorkspace />} />
                      <Route path="/profile" element={<CitizenProfile />} />
                      <Route path="/schemes" element={<GovernmentSchemes />} />
                      <Route path="/explainable-ai" element={<ExplainableAI />} />
                      <Route path="/documents" element={<DocumentsCenter />} />
                      <Route path="/builder" element={<ApplicationBuilder />} />
                      <Route path="/tracker" element={<ApplicationTracker />} />
                      <Route path="/knowledge" element={<KnowledgeCenter />} />
                      <Route path="/fraud" element={<FraudDetectionCenter />} />
                      <Route path="/notifications" element={<NotificationsCenter />} />
                      <Route path="/settings" element={<SettingsCenter />} />
                    </Route>

                    {/* Fallback */}
                    <Route path="/404" element={<NotFound />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Router>
              </ToastProvider>
            </AgentProvider>
          </AuthProvider>
        </LanguageProvider>
      </AccessibilityProvider>
    </ThemeProvider>
  );
}

export default App;
