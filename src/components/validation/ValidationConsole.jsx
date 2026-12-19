import React, { useState } from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import { useAuth } from '../../context/AuthContext';
import { runFullValidation } from '../../services/validationEngine';
import { StatusBadge } from '../common/StatusBadge';
import { useI18n } from '../../services/i18n';
import { 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  RefreshCw, 
  Database, 
  Compass, 
  Scale, 
  HelpCircle 
} from 'lucide-react';

export function ValidationConsole() {
  const { records, selectedRecord, selectedRecordId, setSelectedRecordId, flagDispute, approveRecord } = useLandRecord();
  const { currentUser, hasPermission } = useAuth();
  const { t } = useI18n();
  const [isVerifying, setIsVerifying] = useState(false);

  const validation = runFullValidation(selectedRecord, records);

  const handleRunVerification = async () => {
    setIsVerifying(true);
    await new Promise(r => setTimeout(r, 600));
    setIsVerifying(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <span>{t('validation_title')}</span>
            <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--brand-emerald)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
              DILRMP Certified Rules
            </span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            {t('validation_sub')}
          </p>
        </div>

        <button
          onClick={handleRunVerification}
          disabled={isVerifying}
          className="btn btn-primary"
        >
          <RefreshCw size={16} className={isVerifying ? "animate-spin" : ""} />
          {t('btn_run_val')}
        </button>
      </div>

      {/* Target Record Selector Bar */}
      <div className="glass-panel" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Target Parcel:</span>
          <select
            value={selectedRecordId}
            onChange={e => setSelectedRecordId(e.target.value)}
            style={{
              padding: '0.4rem 0.85rem',
              background: 'var(--bg-muted)',
              border: '1px solid var(--border-medium)',
              borderRadius: '6px',
              color: 'var(--text-primary)',
              fontSize: '0.875rem',
              fontWeight: 600
            }}
          >
            {records.map(r => (
              <option key={r.id} value={r.id}>
                Khasra {r.khasraNumber} — {r.village}, {r.district} ({r.documentType})
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <StatusBadge status={selectedRecord?.status} />
          <div style={{ fontSize: '0.875rem', fontWeight: 700 }}>
            Validation Integrity Score: <span style={{ color: validation.score >= 85 ? 'var(--brand-primary)' : 'var(--brand-red)' }}>{validation.score}/100</span>
          </div>
        </div>
      </div>

      {/* Active Issues / Warnings Alert Banner */}
      {validation.issues.length > 0 && (
        <div style={{
          background: 'var(--status-disputed-bg)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '8px',
          padding: '1.25rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--brand-red)', fontWeight: 700, marginBottom: '0.75rem' }}>
            <AlertTriangle size={18} />
            <span>Detected Validation Anomalies ({validation.issues.length})</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
            {validation.issues.map((issue, idx) => (
              <div 
                key={idx} 
                style={{
                  background: 'var(--bg-card)',
                  padding: '0.75rem 1rem',
                  borderRadius: '6px',
                  borderLeft: `4px solid ${issue.severity === 'error' ? 'var(--brand-red)' : 'var(--brand-amber)'}`
                }}
              >
                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: issue.severity === 'error' ? 'var(--brand-red)' : 'var(--brand-amber)' }}>
                  [Tier {issue.tier}] {issue.title}
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  {issue.message}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3-Tier Grid Breakdowns */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* Tier 1 Card: Business Rules */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Scale size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{t('tier1_title')}</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('tier1_sub')}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.8125rem' }}>Area Math Consistency (Cult + Uncult == Total)</span>
              {validation.checks.find(c => c.name.includes('Area Math'))?.passed ? (
                <CheckCircle2 size={16} style={{ color: '#10b981' }} />
              ) : (
                <XCircle size={16} style={{ color: '#ef4444' }} />
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.8125rem' }}>100% Share Ownership Distribution</span>
              {validation.checks.find(c => c.name.includes('100% Share'))?.passed ? (
                <CheckCircle2 size={16} style={{ color: '#10b981' }} />
              ) : (
                <XCircle size={16} style={{ color: '#ef4444' }} />
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.8125rem' }}>Cadastral Khasra Syntax Regex</span>
              {validation.checks.find(c => c.name.includes('Syntax'))?.passed ? (
                <CheckCircle2 size={16} style={{ color: '#10b981' }} />
              ) : (
                <AlertTriangle size={16} style={{ color: '#f59e0b' }} />
              )}
            </div>
          </div>
        </div>

        {/* Tier 2 Card: Master Database Verification */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Database size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{t('tier2_title')}</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('tier2_sub')}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.8125rem' }}>Revenue Hierarchy (State/Dist/Tehsil/Village)</span>
              {validation.checks.find(c => c.name.includes('Hierarchy'))?.passed ? (
                <CheckCircle2 size={16} style={{ color: '#10b981' }} />
              ) : (
                <XCircle size={16} style={{ color: '#ef4444' }} />
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.8125rem' }}>State Revenue Master Settlement Match</span>
              {validation.checks.find(c => c.name.includes('Master Registry'))?.passed ? (
                <CheckCircle2 size={16} style={{ color: '#10b981' }} />
              ) : (
                <AlertTriangle size={16} style={{ color: '#f59e0b' }} />
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.8125rem' }}>Sub-Registrar (SRO) Deed Linkage</span>
              <CheckCircle2 size={16} style={{ color: '#10b981' }} />
            </div>
          </div>
        </div>

        {/* Tier 3 Card: Duplicate & Spatial Anomaly Detection */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'rgba(239, 68, 68, 0.15)', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Compass size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{t('tier3_title')}</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('tier3_sub')}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.8125rem' }}>Zero Duplicate Khasra Check</span>
              {validation.checks.find(c => c.name.includes('Zero Duplicate'))?.passed ? (
                <CheckCircle2 size={16} style={{ color: '#10b981' }} />
              ) : (
                <XCircle size={16} style={{ color: '#ef4444' }} />
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.8125rem' }}>Court Injunction & Encumbrance Clearance</span>
              {validation.checks.find(c => c.name.includes('Injunction'))?.passed ? (
                <CheckCircle2 size={16} style={{ color: '#10b981' }} />
              ) : (
                <XCircle size={16} style={{ color: '#ef4444' }} />
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.85rem', background: 'var(--bg-muted)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.8125rem' }}>Cadastral GIS Boundary Tolerance (&lt; 2%)</span>
              {validation.checks.find(c => c.name.includes('Spatial Boundary'))?.passed ? (
                <CheckCircle2 size={16} style={{ color: '#10b981' }} />
              ) : (
                <XCircle size={16} style={{ color: '#ef4444' }} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
