import React, { useState } from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import { useAuth } from '../../context/AuthContext';
import { getTranslation } from '../../services/i18n';
import { StatusBadge } from '../common/StatusBadge';
import { 
  Scale, 
  ShieldCheck, 
  FileCheck2, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Compass, 
  Clock, 
  UserCheck,
  Building
} from 'lucide-react';

export function TehsildarBench() {
  const { records, approveRecord, flagDispute, openCertificate, setActiveTab, setSelectedRecordId } = useLandRecord();
  const { currentUser, currentLanguage = 'en' } = useAuth();

  const [benchFilter, setBenchFilter] = useState('pending'); // pending | all | disputed
  const [actionSuccess, setActionSuccess] = useState(null);

  const t = (key) => getTranslation(currentLanguage, key);

  const pendingRecords = records.filter(r => r.status === 'pending');
  const disputedRecords = records.filter(r => r.status === 'disputed');

  const filteredRecords = records.filter(r => {
    if (benchFilter === 'pending') return r.status === 'pending';
    if (benchFilter === 'disputed') return r.status === 'disputed';
    return true;
  });

  const handleSanction = (rec) => {
    approveRecord(rec.id, currentUser);
    setActionSuccess(`Order Passed: Khasra ${rec.khasraNumber} has been officially sanctioned and digitally sealed.`);
    setTimeout(() => setActionSuccess(null), 4000);
  };

  const handleOrderDemarcation = (rec) => {
    const surveyor = prompt("Enter Name/ID of Revenue Inspector (RI) / Surveyor to dispatch:", "RI V. K. Gokhale (Sajja Haveli)");
    if (surveyor) {
      flagDispute(rec.id, `Demarcation Survey Ordered by Tehsildar. Assigned to ${surveyor}.`, currentUser);
      setActionSuccess(`Demarcation order issued for Khasra ${rec.khasraNumber}. Notice dispatched.`);
      setTimeout(() => setActionSuccess(null), 4000);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Bench Header */}
      <div className="glass-panel" style={{
        padding: '1.75rem',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.25rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <span style={{ fontSize: '1.25rem' }}>⚖️</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Revenue Court & Judicial Bench (MLRC Sec 149 / UPRC Sec 34)
            </span>
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {t('tehsildar_title')}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem', marginTop: '0.25rem' }}>
            Officer: <strong>{currentUser.name}</strong> • Jurisdiction: <strong>{currentUser.jurisdiction}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <div style={{ padding: '0.65rem 1.25rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)', textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-amber)' }}>{pendingRecords.length}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Pending Mutation Cases</div>
          </div>
          <div style={{ padding: '0.65rem 1.25rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)', textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-red)' }}>{disputedRecords.length}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Disputes in Hearing</div>
          </div>
        </div>
      </div>

      {actionSuccess && (
        <div style={{
          padding: '0.875rem 1.25rem',
          borderRadius: '6px',
          background: 'var(--status-verified-bg)',
          border: '1px solid rgba(16, 185, 129, 0.4)',
          color: 'var(--brand-primary)',
          fontSize: '0.875rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <CheckCircle2 size={18} />
          {actionSuccess}
        </div>
      )}

      {/* Cause List / Queue Filter Tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', background: 'var(--bg-muted)', borderRadius: '6px', padding: '0.2rem', border: '1px solid var(--border-subtle)' }}>
          {[
            { id: 'pending', label: `Pending Sanction (${pendingRecords.length})` },
            { id: 'disputed', label: `Disputed Cases (${disputedRecords.length})` },
            { id: 'all', label: `All Case Files (${records.length})` }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setBenchFilter(tab.id)}
              style={{
                padding: '0.45rem 1rem',
                borderRadius: '6px',
                border: 'none',
                fontSize: '0.8125rem',
                fontWeight: 600,
                cursor: 'pointer',
                background: benchFilter === tab.id ? 'var(--brand-primary)' : 'transparent',
                color: benchFilter === tab.id ? '#ffffff' : 'var(--text-secondary)'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Digital Evidence Certified under Section 65B Indian Evidence Act
        </span>
      </div>

      {/* Bench Cause List Table */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-medium)', textAlign: 'left', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Case / Khasra No.</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Village & Circle</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Primary Party</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Registered Area</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Status</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600, textAlign: 'right' }}>Judicial Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map(rec => (
                <tr 
                  key={rec.id}
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                      Khasra {rec.khasraNumber}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      Khata {rec.khataNumber} • {rec.documentType}
                    </div>
                  </td>

                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ fontWeight: 500 }}>{rec.village}, {rec.tehsil}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{rec.district}</div>
                  </td>

                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ fontWeight: 600 }}>{rec.owners?.[0]?.name || "N/A"}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {rec.owners?.length || 0} Total Registered Co-owners
                    </div>
                  </td>

                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>{rec.totalAreaHa} Ha</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{rec.totalAreaAcres} Acres</div>
                  </td>

                  <td style={{ padding: '0.875rem 1rem' }}>
                    <StatusBadge status={rec.status} />
                  </td>

                  <td style={{ padding: '0.875rem 1rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.5rem' }}>
                      {rec.status !== 'verified' && (
                        <button
                          onClick={() => handleSanction(rec)}
                          className="btn btn-primary"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
                          title="Officially sanction mutation and apply electronic signature seal"
                        >
                          <ShieldCheck size={13} />
                          {t('btn_sanction')}
                        </button>
                      )}

                      <button
                        onClick={() => handleOrderDemarcation(rec)}
                        className="btn btn-secondary"
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                        title="Dispatch ground demarcation survey"
                      >
                        <Compass size={13} />
                        Survey Order
                      </button>

                      <button
                        onClick={() => openCertificate(rec)}
                        className="btn btn-outline"
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                      >
                        <FileCheck2 size={13} />
                        View RoR
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
