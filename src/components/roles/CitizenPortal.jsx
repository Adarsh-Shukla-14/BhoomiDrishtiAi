import React, { useState } from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import { useAuth } from '../../context/AuthContext';
import { getTranslation } from '../../services/i18n';
import { StatusBadge } from '../common/StatusBadge';
import { 
  Search, 
  FileCheck2, 
  MapPin, 
  Download, 
  AlertTriangle, 
  CheckCircle2, 
  Send, 
  HelpCircle, 
  Sparkles, 
  Layers, 
  PhoneCall, 
  UserCheck 
} from 'lucide-react';

export function CitizenPortal() {
  const { records, openCertificate, setActiveTab, setSelectedRecordId, flagDispute } = useLandRecord();
  const { currentLanguage = 'en' } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('all');
  const [showMutationModal, setShowMutationModal] = useState(false);
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [mutationSuccess, setMutationSuccess] = useState(false);
  const [disputeSuccess, setDisputeSuccess] = useState(false);

  // Form states
  const [mutationForm, setMutationForm] = useState({
    khasra: "247/3",
    applicantName: "Tukaram Baburao Patil",
    mutationType: "Inheritance (वारस नोंद)",
    sroDeedNo: "MH-PUN-2026-9812",
    notes: ""
  });

  const [disputeForm, setDisputeForm] = useState({
    khasra: "247/2",
    disputeType: "Boundary Encroachment (बांध अतिक्रमण)",
    description: "Neighboring parcel overlapping boundary by approximately 10 feet along east ridge."
  });

  // Filter records for citizen view
  const filteredRecords = records.filter(r => {
    const matchesVillage = selectedVillage === 'all' || r.village.toLowerCase() === selectedVillage.toLowerCase();
    const q = searchQuery.toLowerCase();
    const matchesQuery = !searchQuery ||
      r.khasraNumber.toLowerCase().includes(q) ||
      r.village.toLowerCase().includes(q) ||
      (r.owners && r.owners.some(o => o.name.toLowerCase().includes(q)));
    return matchesVillage && matchesQuery;
  });

  const handleApplyMutation = (e) => {
    e.preventDefault();
    setMutationSuccess(true);
    setTimeout(() => {
      setMutationSuccess(false);
      setShowMutationModal(false);
    }, 2500);
  };

  const handleReportDispute = (e) => {
    e.preventDefault();
    setDisputeSuccess(true);
    setTimeout(() => {
      setDisputeSuccess(false);
      setShowDisputeModal(false);
    }, 2500);
  };

  const t = (key) => getTranslation(currentLanguage, key);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      {/* Friendly Citizen Welcome Banner */}
      <div className="glass-panel" style={{
        padding: '2rem 1.5rem',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.25rem 0.75rem', borderRadius: '4px', background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', color: 'var(--brand-primary)', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '0.75rem' }}>
          <span>🌾</span>
          <span>{t('citizen_title')}</span>
        </div>

        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
          {t('citizen_sub')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', maxWidth: '680px', margin: '0 auto 1.5rem' }}>
          Official Government portal to search your 7/12 extract (सातबारा) or Khasra-Khatauni (खतौनी), download digitally signed certified copies, and check encumbrance status.
        </p>

        {/* Big Friendly Search Box */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          maxWidth: '680px',
          margin: '0 auto',
          background: 'var(--bg-muted)',
          padding: '0.4rem 0.65rem',
          borderRadius: '6px',
          border: '1px solid var(--border-medium)'
        }}>
          <Search size={18} style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={t('citizen_search_placeholder')}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '0.875rem',
              outline: 'none',
              padding: '0.4rem'
            }}
          />
          <button 
            className="btn btn-primary"
            style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem', borderRadius: '6px' }}
          >
            {t('btn_search')}
          </button>
        </div>

        {/* Quick Village Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{t('all_villages')}:</span>
          {['all', 'Shindwane', 'Shivpur', 'Rampur'].map(vil => (
            <button
              key={vil}
              onClick={() => setSelectedVillage(vil)}
              style={{
                padding: '0.25rem 0.65rem',
                borderRadius: '9999px',
                border: selectedVillage === vil ? '1px solid var(--brand-primary)' : '1px solid var(--border-subtle)',
                background: selectedVillage === vil ? 'var(--brand-primary)' : 'var(--bg-muted)',
                color: selectedVillage === vil ? '#ffffff' : 'var(--text-secondary)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {vil === 'all' ? t('all_villages') : vil}
            </button>
          ))}
        </div>
      </div>

      {/* Citizen Action Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
        <div 
          onClick={() => setShowMutationModal(true)}
          className="glass-panel" 
          style={{ padding: '1.25rem', cursor: 'pointer', transition: 'transform var(--transition-fast)' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <div style={{ width: '42px', height: '42px', borderRadius: '8px', background: 'var(--status-verified-bg)', color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
            <Sparkles size={20} />
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{t('btn_apply_mutation')}</h3>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            {t('action_mutation_sub')}
          </p>
        </div>

        <div 
          onClick={() => setShowDisputeModal(true)}
          className="glass-panel" 
          style={{ padding: '1.25rem', cursor: 'pointer' }}
        >
          <div style={{ width: '42px', height: '42px', borderRadius: '8px', background: 'var(--status-pending-bg)', color: 'var(--brand-amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
            <AlertTriangle size={20} />
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{t('btn_report_dispute')}</h3>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            {t('action_dispute_sub')}
          </p>
        </div>

        <div 
          onClick={() => setActiveTab('gis')}
          className="glass-panel" 
          style={{ padding: '1.25rem', cursor: 'pointer' }}
        >
          <div style={{ width: '42px', height: '42px', borderRadius: '8px', background: 'var(--status-processing-bg)', color: 'var(--brand-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
            <Layers size={20} />
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{t('nav_gis')}</h3>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            {t('action_quick_search_sub')}
          </p>
        </div>
      </div>

      {/* Citizen Land Parcels Card Feed */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>{t('verified_land_parcels')} ({filteredRecords.length})</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('showing_records')}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
          {filteredRecords.map(rec => (
            <div 
              key={rec.id}
              className="glass-panel"
              style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                border: '1px solid var(--border-medium)',
                background: 'var(--bg-card)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    Khasra {rec.khasraNumber}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {rec.documentType} • Khata {rec.khataNumber}
                  </div>
                </div>
                <StatusBadge status={rec.status} />
              </div>

              <div style={{
                background: 'var(--bg-muted)',
                padding: '0.75rem',
                borderRadius: '6px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.5rem',
                fontSize: '0.8125rem'
              }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Primary Owner:</span>
                  <div style={{ fontWeight: 600 }}>{rec.owners?.[0]?.name || "N/A"}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Total Area:</span>
                  <div style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>{rec.totalAreaHa} Ha ({rec.totalAreaAcres} Acres)</div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Village & Tehsil:</span>
                  <div>{rec.village}, {rec.tehsil}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>District & State:</span>
                  <div>{rec.district}, {rec.state}</div>
                </div>
              </div>

              {/* Encumbrance Pill */}
              {rec.encumbrances && rec.encumbrances.length > 0 && (
                <div style={{
                  padding: '0.4rem 0.65rem',
                  borderRadius: '6px',
                  background: 'var(--status-pending-bg)',
                  border: '1px solid rgba(245, 158, 11, 0.25)',
                  fontSize: '0.75rem',
                  color: 'var(--brand-amber)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}>
                  <AlertTriangle size={13} />
                  <span>{rec.encumbrances[0].type}: {rec.encumbrances[0].institution}</span>
                </div>
              )}

              {/* 1-Click Download Certified Copy */}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                <button
                  onClick={() => openCertificate(rec)}
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '0.55rem', fontSize: '0.8125rem' }}
                >
                  <Download size={14} />
                  {t('btn_download_ror')}
                </button>

                <button
                  onClick={() => {
                    setSelectedRecordId(rec.id);
                    setActiveTab('gis');
                  }}
                  className="btn btn-secondary"
                  style={{ padding: '0.55rem 0.85rem', fontSize: '0.8125rem' }}
                  title="View on Map"
                >
                  <MapPin size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* e-Mutation Modal */}
      {showMutationModal && (
        <div className="modal-backdrop" onClick={() => setShowMutationModal(false)}>
          <div className="modal-card" style={{ padding: '1.75rem' }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Online e-Mutation Application (ई-नामांतरण अर्ज)
            </h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Submit your transfer of title request to Haveli Tehsil Revenue Court under MLRC Section 149 / UPRC Section 34.
            </p>

            {mutationSuccess ? (
              <div style={{ padding: '1.5rem', background: 'var(--status-verified-bg)', borderRadius: '6px', color: 'var(--brand-primary)', textAlign: 'center' }}>
                <CheckCircle2 size={36} style={{ margin: '0 auto 0.5rem' }} />
                <div style={{ fontWeight: 700 }}>e-Mutation Application Filed Successfully!</div>
                <div style={{ fontSize: '0.8125rem', marginTop: '0.25rem' }}>Acknowledgment Number: <strong>MH-MUT-2026-98144</strong></div>
                <div style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: 'var(--brand-primary)' }}>Notice issued to Tehsildar & Patwari. 30-day statutory objection window initiated.</div>
              </div>
            ) : (
              <form onSubmit={handleApplyMutation} style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Target Khasra Number:</label>
                  <input
                    type="text"
                    value={mutationForm.khasra}
                    onChange={e => setMutationForm({ ...mutationForm, khasra: e.target.value })}
                    className="field-input"
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Applicant Name:</label>
                  <input
                    type="text"
                    value={mutationForm.applicantName}
                    onChange={e => setMutationForm({ ...mutationForm, applicantName: e.target.value })}
                    className="field-input"
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Mutation Type:</label>
                  <select
                    value={mutationForm.mutationType}
                    onChange={e => setMutationForm({ ...mutationForm, mutationType: e.target.value })}
                    className="field-input"
                  >
                    <option>Inheritance (वारस नोंद / वरासत)</option>
                    <option>Registered Sale Deed (बैनामा / खरेदीखत)</option>
                    <option>Family Partition (वाटप पत्र)</option>
                    <option>Gift Deed (बक्षीसपत्र)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Sub-Registrar Deed No. (Registration Act Sec 17):</label>
                  <input
                    type="text"
                    value={mutationForm.sroDeedNo}
                    onChange={e => setMutationForm({ ...mutationForm, sroDeedNo: e.target.value })}
                    className="field-input"
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    Submit e-Mutation Application
                  </button>
                  <button type="button" onClick={() => setShowMutationModal(false)} className="btn btn-secondary">
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Dispute Modal */}
      {showDisputeModal && (
        <div className="modal-backdrop" onClick={() => setShowDisputeModal(false)}>
          <div className="modal-card" style={{ padding: '1.75rem' }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              File Land Boundary Dispute (सीमा विवाद तक्रार)
            </h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Report boundary encroachment or dispute to the Sub-Divisional Revenue Officer for survey demarcation.
            </p>

            {disputeSuccess ? (
              <div style={{ padding: '1.5rem', background: 'var(--status-disputed-bg)', borderRadius: '6px', color: 'var(--brand-red)', textAlign: 'center' }}>
                <CheckCircle2 size={36} style={{ margin: '0 auto 0.5rem', color: 'var(--brand-red)' }} />
                <div style={{ fontWeight: 700 }}>Dispute Grievance Logged!</div>
                <div style={{ fontSize: '0.8125rem', marginTop: '0.25rem' }}>Grievance ID: <strong>GRV-MH-2026-0811</strong></div>
                <div style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: 'var(--brand-red)' }}>Forwarded to Circle Officer & Talathi for joint physical site survey.</div>
              </div>
            ) : (
              <form onSubmit={handleReportDispute} style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Disputed Khasra Number:</label>
                  <input
                    type="text"
                    value={disputeForm.khasra}
                    onChange={e => setDisputeForm({ ...disputeForm, khasra: e.target.value })}
                    className="field-input"
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Dispute Category:</label>
                  <select
                    value={disputeForm.disputeType}
                    onChange={e => setDisputeForm({ ...disputeForm, disputeType: e.target.value })}
                    className="field-input"
                  >
                    <option>Boundary Encroachment (बांध अतिक्रमण)</option>
                    <option>Area Discrepancy between Map & 7/12</option>
                    <option>Unauthorized Mutation (गैरकायदेशीर फेरफार)</option>
                    <option>Right of Way Obstruction (रस्ता वहिवाट वाद)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Brief Details & Description:</label>
                  <textarea
                    rows={3}
                    value={disputeForm.description}
                    onChange={e => setDisputeForm({ ...disputeForm, description: e.target.value })}
                    className="field-input"
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <button type="submit" className="btn btn-danger" style={{ flex: 1 }}>
                    Register Official Dispute
                  </button>
                  <button type="button" onClick={() => setShowDisputeModal(false)} className="btn btn-secondary">
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
