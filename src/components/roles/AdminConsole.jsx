import React from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import { useAuth } from '../../context/AuthContext';
import { STATE_DIGITIZATION_STATS } from '../../services/mockData';
import { useI18n } from '../../services/i18n';
import { 
  ShieldCheck, 
  Server, 
  Database, 
  Users, 
  Layers, 
  FileText, 
  Lock, 
  RefreshCw,
  BarChart3,
  Activity
} from 'lucide-react';

export function AdminConsole() {
  const { records, auditLogs, setActiveTab } = useLandRecord();
  const { currentUser } = useAuth();
  const { t } = useI18n();

  const totalVillages = STATE_DIGITIZATION_STATS.reduce((acc, s) => acc + s.totalVillages, 0);
  const totalDigitized = STATE_DIGITIZATION_STATS.reduce((acc, s) => acc + s.digitizedVillages, 0);
  const overallNationalPct = ((totalDigitized / totalVillages) * 100).toFixed(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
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
            <span style={{ fontSize: '1.25rem' }}>👨‍💼</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              National Land Informatics Central Directorate (NIC)
            </span>
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {t('admin_title')}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem', marginTop: '0.25rem' }}>
            {t('admin_sub')}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            onClick={() => setActiveTab('storage')} 
            className="btn btn-primary"
          >
            <Database size={16} />
            Manage Cloud Storage (SIH2026)
          </button>
          <button 
            onClick={() => setActiveTab('audit')} 
            className="btn btn-secondary"
          >
            <Lock size={16} />
            Security Audit Trail
          </button>
        </div>
      </div>

      {/* National Progress Metric Banner */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#c084fc' }}>
            <BarChart3 size={24} />
          </div>
          <div>
            <div className="kpi-value">{overallNationalPct}%</div>
            <div className="kpi-label">National DILRMP Digitization Index</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <Database size={24} />
          </div>
          <div>
            <div className="kpi-value">{records.length}</div>
            <div className="kpi-label">Pilot Firestore Records</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>
            <Activity size={24} />
          </div>
          <div>
            <div className="kpi-value">{auditLogs.length}</div>
            <div className="kpi-label">Immutable SHA-256 Audit Logs</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
            <Server size={24} />
          </div>
          <div>
            <div className="kpi-value">99.98%</div>
            <div className="kpi-label">API Gateway Health</div>
          </div>
        </div>
      </div>

      {/* State-by-State Modernization Table */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>
          State Revenue Department Digitization Telemetry
        </h3>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-medium)', textAlign: 'left', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>State / UT</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Total Revenue Villages</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Digitized Villages</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Completion %</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Cadastral Maps Done</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Digital RoR %</th>
              </tr>
            </thead>
            <tbody>
              {STATE_DIGITIZATION_STATS.map(st => (
                <tr key={st.state} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{st.state}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>{st.totalVillages.toLocaleString()}</td>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 600, color: 'var(--brand-primary)' }}>{st.digitizedVillages.toLocaleString()}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div className="confidence-bar" style={{ width: '80px', height: '6px' }}>
                        <div className="confidence-fill confidence-high" style={{ width: `${st.percentage}%` }} />
                      </div>
                      <span style={{ fontWeight: 700 }}>{st.percentage}%</span>
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem 1rem' }}>{st.mapsCadastralDone}%</td>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 700, color: '#10b981' }}>{st.rorGenerated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
