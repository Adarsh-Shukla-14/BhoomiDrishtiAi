import React, { useState } from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import { useAuth } from '../../context/AuthContext';
import { STATE_DIGITIZATION_STATS } from '../../services/mockData';
import { StatusBadge } from '../common/StatusBadge';
import { ConfidenceMeter } from '../common/ConfidenceMeter';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertOctagon, 
  ArrowUpRight, 
  Search, 
  Filter, 
  Eye, 
  MapPin, 
  Sparkles,
  Layers,
  Award
} from 'lucide-react';

export function DashboardOverview() {
  const { records, setSelectedRecordId, setActiveTab, openCertificate } = useLandRecord();
  const { currentUser, hasPermission, t } = useAuth();
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Compute KPI metrics
  const totalDocs = records.length;
  const verifiedCount = records.filter(r => r.status === 'verified').length;
  const pendingCount = records.filter(r => r.status === 'pending').length;
  const disputedCount = records.filter(r => r.status === 'disputed').length;
  
  const avgAccuracy = records.length > 0 
    ? (records.reduce((acc, r) => acc + (r.overallConfidence || 90), 0) / records.length).toFixed(1)
    : "95.2";

  // Filtered records list
  const filteredRecords = records.filter(r => {
    const matchesStatus = filterStatus === 'all' || r.status === filterStatus;
    const query = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery || 
      (r.khasraNumber && r.khasraNumber.toLowerCase().includes(query)) ||
      (r.village && r.village.toLowerCase().includes(query)) ||
      (r.district && r.district.toLowerCase().includes(query)) ||
      (r.owners && r.owners.some(o => o.name.toLowerCase().includes(query)));
    return matchesStatus && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Welcome Banner with Quick Ingestion Trigger */}
      <div className="glass-panel" style={{
        padding: '1.5rem 1.75rem',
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
            <span style={{ fontSize: '1.25rem' }}>🇮🇳</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {t('brand_sub')}
            </span>
          </div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {t('nav_dashboard')}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem', marginTop: '0.25rem', maxWidth: '720px' }}>
            Automated multilingual OCR, cross-registry validation, and cadastral GIS alignment for transparent governance.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            onClick={() => setActiveTab('digitization')}
            className="btn btn-primary"
          >
            <Sparkles size={16} />
            {t('nav_digitization')}
          </button>
          <button 
            onClick={() => setActiveTab('gis')}
            className="btn btn-secondary"
          >
            <Layers size={16} />
            {t('nav_gis')}
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>
            <FileText size={24} />
          </div>
          <div>
            <div className="kpi-value">{totalDocs}</div>
            <div className="kpi-label">{t('kpi_digitized')}</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <Award size={24} />
          </div>
          <div>
            <div className="kpi-value">{avgAccuracy}%</div>
            <div className="kpi-label">{t('kpi_accuracy')}</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
            <Clock size={24} />
          </div>
          <div>
            <div className="kpi-value">{pendingCount}</div>
            <div className="kpi-label">{t('kpi_pending')}</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' }}>
            <AlertOctagon size={24} />
          </div>
          <div>
            <div className="kpi-value">{disputedCount}</div>
            <div className="kpi-label">{t('kpi_disputes')}</div>
          </div>
        </div>
      </div>

      {/* State-wise DILRMP Progress Bars */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>National Land Record Digitization Index</h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              Real-time synchronization across pilot states under Ministry of Rural Development
            </p>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Updated Today, 14:00 IST</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {STATE_DIGITIZATION_STATS.map(st => (
            <div 
              key={st.state}
              style={{
                background: 'var(--bg-muted)',
                padding: '1rem',
                borderRadius: '6px',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{st.state}</span>
                <span style={{ fontWeight: 700, color: 'var(--brand-primary)', fontSize: '0.875rem' }}>{st.percentage}%</span>
              </div>
              <div className="confidence-bar" style={{ height: '6px' }}>
                <div className="confidence-fill confidence-high" style={{ width: `${st.percentage}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <span>{st.digitizedVillages.toLocaleString()} / {st.totalVillages.toLocaleString()} Villages</span>
                <span>Cadastral Maps: {st.mapsCadastralDone}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Digitized Land Records Master Ledger */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Digitized Land Records Ledger</h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              Inspected records with confidence scoring, validation checks, and cadastral linkage
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {/* Search Input */}
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search Khasra, Owner, Village..."
                style={{
                  padding: '0.45rem 0.75rem 0.45rem 2rem',
                  background: 'var(--bg-muted)',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '6px',
                  color: 'var(--text-primary)',
                  fontSize: '0.8125rem',
                  width: '240px'
                }}
              />
            </div>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', background: 'var(--bg-muted)', borderRadius: '6px', padding: '0.2rem', border: '1px solid var(--border-subtle)' }}>
              {['all', 'verified', 'pending', 'disputed'].map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '4px',
                    border: 'none',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'capitalize',
                    cursor: 'pointer',
                    background: filterStatus === st ? 'var(--brand-primary)' : 'transparent',
                    color: filterStatus === st ? '#ffffff' : 'var(--text-secondary)'
                  }}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-medium)', textAlign: 'left', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Khasra / Document</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Jurisdiction</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Primary Landowner</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Area (Ha)</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>OCR Confidence</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Status</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: 600, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map(rec => (
                <tr 
                  key={rec.id}
                  style={{
                    borderBottom: '1px solid var(--border-subtle)',
                    transition: 'background var(--transition-fast)'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-muted)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.875rem' }}>
                      Khasra {rec.khasraNumber}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {rec.documentType} • Khata {rec.khataNumber}
                    </div>
                  </td>

                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ fontWeight: 500 }}>{rec.village}, {rec.tehsil}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{rec.district}, {rec.state}</div>
                  </td>

                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ fontWeight: 600 }}>{rec.owners && rec.owners[0] ? rec.owners[0].name : "N/A"}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {rec.owners && rec.owners.length > 1 ? `+${rec.owners.length - 1} Co-owners` : "Sole Owner"}
                    </div>
                  </td>

                  <td style={{ padding: '0.875rem 1rem' }}>
                    <div style={{ fontWeight: 600, color: 'var(--brand-primary)' }}>{rec.totalAreaHa} Ha</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{rec.totalAreaAcres} Acres</div>
                  </td>

                  <td style={{ padding: '0.875rem 1rem', minWidth: '130px' }}>
                    <ConfidenceMeter score={rec.overallConfidence || 92} size="sm" />
                  </td>

                  <td style={{ padding: '0.875rem 1rem' }}>
                    <StatusBadge status={rec.status} />
                  </td>

                  <td style={{ padding: '0.875rem 1rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.5rem' }}>
                      {/* HITL Edit button */}
                      <button
                        onClick={() => {
                          setSelectedRecordId(rec.id);
                          setActiveTab('hitl');
                        }}
                        className="btn btn-secondary"
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                        title="Open in HITL Verification Workbench"
                      >
                        Verify
                      </button>

                      {/* Official Certificate Button */}
                      <button
                        onClick={() => openCertificate(rec)}
                        className="btn btn-outline"
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                        title="View Official Digitized RoR Certificate"
                      >
                        Certificate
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
