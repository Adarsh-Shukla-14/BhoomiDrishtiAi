import React, { useState, useEffect } from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../common/StatusBadge';
import { ConfidenceMeter } from '../common/ConfidenceMeter';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Save, 
  CheckCircle2, 
  AlertTriangle, 
  FileCheck2, 
  Eye, 
  Users, 
  MapPin, 
  Building,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export function HitlVerification() {
  const { 
    records, 
    selectedRecord, 
    selectedRecordId, 
    setSelectedRecordId, 
    updateRecord, 
    approveRecord, 
    flagDispute,
    openCertificate 
  } = useLandRecord();

  const { currentUser, hasPermission, t } = useAuth();

  // Active form state for editing
  const [formData, setFormData] = useState({
    khasraNumber: '',
    khataNumber: '',
    surveyNumber: '',
    hissaNumber: '',
    village: '',
    tehsil: '',
    district: '',
    state: '',
    landClassification: '',
    tenancyRights: '',
    totalAreaHa: 0,
    cultivableAreaHa: 0,
    uncultivableAreaHa: 0,
    owners: []
  });

  // Zoom & Pan state for document viewer
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activeHoverField, setActiveHoverField] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync form when selectedRecord changes
  useEffect(() => {
    if (selectedRecord) {
      setFormData({
        khasraNumber: selectedRecord.khasraNumber || '',
        khataNumber: selectedRecord.khataNumber || '',
        surveyNumber: selectedRecord.surveyNumber || '',
        hissaNumber: selectedRecord.hissaNumber || '',
        village: selectedRecord.village || '',
        tehsil: selectedRecord.tehsil || '',
        district: selectedRecord.district || '',
        state: selectedRecord.state || '',
        landClassification: selectedRecord.landClassification || '',
        tenancyRights: selectedRecord.tenancyRights || '',
        totalAreaHa: selectedRecord.totalAreaHa || 0,
        cultivableAreaHa: selectedRecord.cultivableAreaHa || 0,
        uncultivableAreaHa: selectedRecord.uncultivableAreaHa || 0,
        owners: selectedRecord.owners ? JSON.parse(JSON.stringify(selectedRecord.owners)) : []
      });
    }
  }, [selectedRecordId, selectedRecord]);

  const handleFieldChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const handleOwnerShareChange = (idx, newShare) => {
    setFormData(prev => {
      const updatedOwners = [...prev.owners];
      updatedOwners[idx].share = parseFloat(newShare) || 0;
      return { ...prev, owners: updatedOwners };
    });
  };

  const handleOwnerNameChange = (idx, newName) => {
    setFormData(prev => {
      const updatedOwners = [...prev.owners];
      updatedOwners[idx].name = newName;
      return { ...prev, owners: updatedOwners };
    });
  };

  const handleSaveCorrections = () => {
    updateRecord(selectedRecordId, formData, currentUser, selectedRecord.rawExtraction);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleApprove = () => {
    approveRecord(selectedRecordId, currentUser);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleRaiseDispute = () => {
    const reason = prompt("Enter specific reason for raising dispute / anomaly flag:", "Area mismatch between GIS cadastral polygon and revenue ledger");
    if (reason) {
      flagDispute(selectedRecordId, reason, currentUser);
    }
  };

  // Compute live validation metrics on the fly
  const totalOwnerShares = formData.owners.reduce((sum, o) => sum + (parseFloat(o.share) || 0), 0);
  const isShare100 = Math.abs(totalOwnerShares - 100) < 0.1;
  const areaSumDiff = Math.abs(parseFloat(formData.totalAreaHa) - (parseFloat(formData.cultivableAreaHa) + parseFloat(formData.uncultivableAreaHa)));
  const isAreaConsistent = areaSumDiff < 0.005;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Top Header & Record Selector */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <span>{t('hitl_title')}</span>
            <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
              Dual-Pane OCR Inspector
            </span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>
            {t('hitl_sub')}
          </p>
        </div>

        {/* Record Selector Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {records.map(r => (
            <button
              key={r.id}
              onClick={() => setSelectedRecordId(r.id)}
              style={{
                padding: '0.4rem 0.75rem',
                borderRadius: '6px',
                border: selectedRecordId === r.id ? '1px solid var(--brand-primary)' : '1px solid var(--border-subtle)',
                background: selectedRecordId === r.id ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-card-solid)',
                color: selectedRecordId === r.id ? '#ffffff' : 'var(--text-secondary)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              Khasra {r.khasraNumber} ({r.village})
            </button>
          ))}
        </div>
      </div>

      {/* Main Side-by-Side Dual-Pane Workbench */}
      <div className="hitl-container">
        {/* Left Pane: High-Res Original Document with Dynamic Bounding Box Highlights */}
        <div className="doc-viewer-pane">
          <div className="doc-viewer-toolbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem', fontWeight: 600 }}>
              <Eye size={15} style={{ color: 'var(--brand-primary)' }} />
              <span>Original Scan: {selectedRecord?.documentType || "Land Record"}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2.5))}
                style={{ background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', padding: '0.35rem', borderRadius: '4px', cursor: 'pointer' }}
                title="Zoom In"
              >
                <ZoomIn size={14} />
              </button>
              <button
                onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
                style={{ background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', padding: '0.35rem', borderRadius: '4px', cursor: 'pointer' }}
                title="Zoom Out"
              >
                <ZoomOut size={14} />
              </button>
              <button
                onClick={() => setZoomLevel(1)}
                style={{ background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', padding: '0.35rem', borderRadius: '4px', cursor: 'pointer' }}
                title="Reset Zoom"
              >
                <RotateCw size={14} />
              </button>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', minWidth: '40px' }}>
                {Math.round(zoomLevel * 100)}%
              </span>
            </div>
          </div>

          <div className="doc-canvas-area">
            <div 
              className="doc-image-wrapper"
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'top center'
              }}
            >
              <img 
                src={selectedRecord?.sampleImage || '/samples/sample_7_12_maharashtra.svg'} 
                alt="Document Scan" 
                className="doc-image"
                style={{ width: '600px' }}
              />

              {/* Dynamic Bounding Box Overlay if hovering a specific field */}
              {activeHoverField === 'khasra' && (
                <div 
                  className="ocr-bounding-box active"
                  style={{ top: '20%', left: '5%', width: '30%', height: '7%' }}
                />
              )}
              {activeHoverField === 'owners' && (
                <div 
                  className="ocr-bounding-box active"
                  style={{ top: '39%', left: '5%', width: '48%', height: '22%' }}
                />
              )}
              {activeHoverField === 'area' && (
                <div 
                  className="ocr-bounding-box active"
                  style={{ top: '27%', left: '32%', width: '30%', height: '10%' }}
                />
              )}
              {activeHoverField === 'jurisdiction' && (
                <div 
                  className="ocr-bounding-box active"
                  style={{ top: '14%', left: '5%', width: '90%', height: '5%' }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Right Pane: Structured Predefined Fields & Inline Validation */}
        <div className="extracted-fields-pane">
          {/* Action Toolbar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1.25rem',
            background: 'var(--bg-card-solid)',
            borderBottom: '1px solid var(--border-subtle)',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <StatusBadge status={selectedRecord?.status} />
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                OCR Confidence: <strong style={{ color: '#10b981' }}>{selectedRecord?.overallConfidence || 92}%</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={handleSaveCorrections}
                className="btn btn-secondary"
                style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem' }}
              >
                <Save size={14} />
                {t('btn_save_corrections')}
              </button>

              {hasPermission('APPROVE_ROR') && selectedRecord?.status !== 'verified' && (
                <button
                  onClick={handleApprove}
                  className="btn btn-primary"
                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.75rem' }}
                >
                  <ShieldCheck size={14} />
                  {t('btn_approve_record')}
                </button>
              )}

              <button
                onClick={handleRaiseDispute}
                className="btn btn-danger"
                style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem' }}
              >
                {t('btn_flag_dispute')}
              </button>

              <button
                onClick={() => openCertificate(selectedRecord)}
                className="btn btn-outline"
                style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem' }}
              >
                <FileCheck2 size={14} />
                RoR
              </button>
            </div>
          </div>

          {saveSuccess && (
            <div style={{
              background: 'rgba(16, 185, 129, 0.15)',
              borderBottom: '1px solid rgba(16, 185, 129, 0.3)',
              color: '#10b981',
              padding: '0.5rem 1.25rem',
              fontSize: '0.75rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <CheckCircle2 size={14} />
              Corrections saved successfully and logged to Active Learning retraining dataset!
            </div>
          )}

          {/* Scrollable Fields Form */}
          <div className="fields-scroll-area">
            {/* Section 1: Survey & Identifiers */}
            <div 
              className="field-group-card"
              onMouseEnter={() => setActiveHoverField('khasra')}
              onMouseLeave={() => setActiveHoverField(null)}
            >
              <div className="field-group-title">
                <span>1. Parcel & Cadastral Identifiers</span>
                <span style={{ fontSize: '0.7rem', color: '#10b981' }}>98.2% Conf</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Khasra / Gata No.</span>
                  </div>
                  <input
                    type="text"
                    value={formData.khasraNumber}
                    onChange={e => handleFieldChange('khasraNumber', e.target.value)}
                    className="field-input"
                  />
                </div>

                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Khata / Khatuni No.</span>
                  </div>
                  <input
                    type="text"
                    value={formData.khataNumber}
                    onChange={e => handleFieldChange('khataNumber', e.target.value)}
                    className="field-input"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Survey Number</span>
                  </div>
                  <input
                    type="text"
                    value={formData.surveyNumber}
                    onChange={e => handleFieldChange('surveyNumber', e.target.value)}
                    className="field-input"
                  />
                </div>

                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Hissa / Sub-division</span>
                  </div>
                  <input
                    type="text"
                    value={formData.hissaNumber}
                    onChange={e => handleFieldChange('hissaNumber', e.target.value)}
                    className="field-input"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Administrative Jurisdiction */}
            <div 
              className="field-group-card"
              onMouseEnter={() => setActiveHoverField('jurisdiction')}
              onMouseLeave={() => setActiveHoverField(null)}
            >
              <div className="field-group-title">
                <span>2. Administrative Jurisdiction</span>
                <span style={{ fontSize: '0.7rem', color: '#10b981' }}>97.5% Conf</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Revenue Village (गाव)</span>
                  </div>
                  <input
                    type="text"
                    value={formData.village}
                    onChange={e => handleFieldChange('village', e.target.value)}
                    className="field-input"
                  />
                </div>

                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Tehsil / Taluka</span>
                  </div>
                  <input
                    type="text"
                    value={formData.tehsil}
                    onChange={e => handleFieldChange('tehsil', e.target.value)}
                    className="field-input"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">District</span>
                  </div>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={e => handleFieldChange('district', e.target.value)}
                    className="field-input"
                  />
                </div>

                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">State</span>
                  </div>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={e => handleFieldChange('state', e.target.value)}
                    className="field-input"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Spatial Area & Classification */}
            <div 
              className="field-group-card"
              onMouseEnter={() => setActiveHoverField('area')}
              onMouseLeave={() => setActiveHoverField(null)}
            >
              <div className="field-group-title">
                <span>3. Area & Classification</span>
                {!isAreaConsistent && (
                  <span style={{ fontSize: '0.7rem', color: '#ef4444', fontWeight: 700 }}>
                    ⚠️ Area Sum Mismatch
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Total Area (Ha)</span>
                  </div>
                  <input
                    type="number"
                    step="0.0001"
                    value={formData.totalAreaHa}
                    onChange={e => handleFieldChange('totalAreaHa', parseFloat(e.target.value) || 0)}
                    className="field-input"
                  />
                </div>

                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Cultivable (Ha)</span>
                  </div>
                  <input
                    type="number"
                    step="0.0001"
                    value={formData.cultivableAreaHa}
                    onChange={e => handleFieldChange('cultivableAreaHa', parseFloat(e.target.value) || 0)}
                    className="field-input"
                  />
                </div>

                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Uncultivable (Ha)</span>
                  </div>
                  <input
                    type="number"
                    step="0.0001"
                    value={formData.uncultivableAreaHa}
                    onChange={e => handleFieldChange('uncultivableAreaHa', parseFloat(e.target.value) || 0)}
                    className="field-input"
                  />
                </div>
              </div>

              <div style={{ marginTop: '0.5rem' }}>
                <div className="field-row">
                  <div className="field-label-bar">
                    <span className="field-label">Land Classification</span>
                  </div>
                  <input
                    type="text"
                    value={formData.landClassification}
                    onChange={e => handleFieldChange('landClassification', e.target.value)}
                    className="field-input"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Landowners & Shares */}
            <div 
              className="field-group-card"
              onMouseEnter={() => setActiveHoverField('owners')}
              onMouseLeave={() => setActiveHoverField(null)}
            >
              <div className="field-group-title">
                <span>4. Registered Landowners & Shares</span>
                <span style={{ 
                  fontSize: '0.75rem', 
                  fontWeight: 700, 
                  color: isShare100 ? '#10b981' : '#ef4444' 
                }}>
                  Total Share: {totalOwnerShares.toFixed(1)}% {isShare100 ? '✓' : '⚠️ Must sum to 100%'}
                </span>
              </div>

              {formData.owners.map((owner, idx) => (
                <div 
                  key={owner.id || idx} 
                  style={{
                    padding: '0.75rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: '6px',
                    marginBottom: '0.5rem',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.75rem' }}>
                    <div>
                      <span className="field-label">Owner Name #{idx + 1}</span>
                      <input
                        type="text"
                        value={owner.name}
                        onChange={e => handleOwnerNameChange(idx, e.target.value)}
                        className="field-input"
                        style={{ marginTop: '0.2rem' }}
                      />
                    </div>
                    <div>
                      <span className="field-label">Share %</span>
                      <input
                        type="number"
                        step="0.1"
                        value={owner.share}
                        onChange={e => handleOwnerShareChange(idx, e.target.value)}
                        className="field-input"
                        style={{ marginTop: '0.2rem' }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
