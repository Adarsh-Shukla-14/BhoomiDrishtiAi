import React, { Suspense, lazy } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LandRecordProvider, useLandRecord } from './context/LandRecordContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { RorCertificateModal } from './components/certificate/RorCertificateModal';

// Fast initial core view
import { CitizenPortal } from './components/roles/CitizenPortal';

// Code-split / lazy-loaded heavy views for maximum performance, 60 FPS, and instant initial paint
const DashboardOverview = lazy(() => import('./components/dashboard/DashboardOverview').then(m => ({ default: m.DashboardOverview })));
const DocumentUpload = lazy(() => import('./components/digitization/DocumentUpload').then(m => ({ default: m.DocumentUpload })));
const HitlVerification = lazy(() => import('./components/digitization/HitlVerification').then(m => ({ default: m.HitlVerification })));
const ValidationConsole = lazy(() => import('./components/validation/ValidationConsole').then(m => ({ default: m.ValidationConsole })));
const CadastralMapViewer = lazy(() => import('./components/gis/CadastralMapViewer').then(m => ({ default: m.CadastralMapViewer })));
const AuditTrailViewer = lazy(() => import('./components/audit/AuditTrailViewer').then(m => ({ default: m.AuditTrailViewer })));
const ApiExplorer = lazy(() => import('./components/api/ApiExplorer').then(m => ({ default: m.ApiExplorer })));
const TehsildarBench = lazy(() => import('./components/roles/TehsildarBench').then(m => ({ default: m.TehsildarBench })));
const AdminConsole = lazy(() => import('./components/roles/AdminConsole').then(m => ({ default: m.AdminConsole })));
const StorageManager = lazy(() => import('./components/storage/StorageManager').then(m => ({ default: m.StorageManager })));
const LegalComplianceView = lazy(() => import('./components/legal/LegalComplianceView').then(m => ({ default: m.LegalComplianceView })));

function ViewLoader() {
  return (
    <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
      Loading module...
    </div>
  );
}

function MainViewport() {
  const { activeTab, records, openCertificate } = useLandRecord();
  const { currentRole } = useAuth();

  return (
    <main className="main-content">
      <Navbar />
      <div className="content-viewport">
        <Suspense fallback={<ViewLoader />}>
          {/* Role-adaptive views */}
          {activeTab === 'citizen' && <CitizenPortal />}
          {activeTab === 'tehsildar' && <TehsildarBench />}
          {activeTab === 'admin' && <AdminConsole />}

          {/* Standard Core Modules */}
          {activeTab === 'dashboard' && <DashboardOverview />}
          {activeTab === 'digitization' && <DocumentUpload />}
          {activeTab === 'hitl' && <HitlVerification />}
          {activeTab === 'validation' && <ValidationConsole />}
          {activeTab === 'gis' && <CadastralMapViewer />}
          {activeTab === 'storage' && <StorageManager />}
          {activeTab === 'legal' && <LegalComplianceView />}
          {activeTab === 'certificates' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Digitized Record of Rights (RoR) Certificates</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>
                  Generate printable demonstration RoR-style records using synthetic sample data. These are not official government certificates.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {records.map(rec => (
                  <div key={rec.id} className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                        Khasra {rec.khasraNumber}
                      </span>
                      <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'var(--status-verified-bg)', color: 'var(--brand-primary)', fontWeight: 600 }}>
                        {rec.documentType}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                      <div>Village: <strong>{rec.village}</strong>, Tehsil: <strong>{rec.tehsil}</strong></div>
                      <div>District: <strong>{rec.district}</strong>, State: <strong>{rec.state}</strong></div>
                      <div>Area: <strong>{rec.totalAreaHa} Ha ({rec.totalAreaAcres} Acres)</strong></div>
                      <div>Khata: <strong>{rec.khataNumber}</strong></div>
                    </div>

                    <button
                      onClick={() => openCertificate(rec)}
                      className="btn btn-primary"
                      style={{ marginTop: '0.5rem', width: '100%', padding: '0.5rem' }}
                    >
                      Generate Demonstration Record
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'audit' && <AuditTrailViewer />}
          {activeTab === 'api' && <ApiExplorer />}
        </Suspense>
      </div>

      {/* Global Certificate Modal */}
      <RorCertificateModal />
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LandRecordProvider>
        <div className="app-layout">
          <Sidebar />
          <MainViewport />
        </div>
      </LandRecordProvider>
    </AuthProvider>
  );
}
