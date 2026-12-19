import React, { useState } from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import { CADASTRAL_GEOJSON } from '../../services/mockData';
import { useI18n } from '../../services/i18n';
import { Terminal, Send, CheckCircle2, Copy, Code, ExternalLink } from 'lucide-react';

export function ApiExplorer() {
  const { records, selectedRecord } = useLandRecord();
  const { t } = useI18n();

  const endpoints = [
    {
      id: 'get_ror',
      method: 'GET',
      path: '/api/v1/records/khasra/:khasraNumber',
      title: 'Query Public Digitized Record of Rights (RoR)',
      description: 'Returns structured RoR data for citizen verification or government portal lookup.',
      defaultParam: selectedRecord?.khasraNumber || '247/3',
      sampleResponse: (param) => {
        const match = records.find(r => r.khasraNumber === param) || records[0];
        return {
          status: "SUCCESS",
          code: 200,
          timestamp: new Date().toISOString(),
          record: {
            id: match.id,
            khasraNumber: match.khasraNumber,
            khataNumber: match.khataNumber,
            village: match.village,
            tehsil: match.tehsil,
            district: match.district,
            state: match.state,
            totalAreaHa: match.totalAreaHa,
            totalAreaAcres: match.totalAreaAcres,
            landClassification: match.landClassification,
            owners: match.owners,
            encumbrances: match.encumbrances,
            verified: match.status === 'verified',
            approvedBy: match.approvedBy
          }
        };
      }
    },
    {
      id: 'verify_mortgage',
      method: 'POST',
      path: '/api/v1/verify/mortgage',
      title: 'Bank Mortgage Clearance & Title Encumbrance Check',
      description: 'Used by scheduled commercial banks to check existing crop loans or civil injunctions before issuing loans.',
      defaultBody: JSON.stringify({
        bankCode: "MAHABANK_PUN",
        khasraNumber: "247/3",
        village: "Shindwane",
        requestedLoanAmount: 500000
      }, null, 2),
      sampleResponse: () => {
        return {
          status: "SUCCESS",
          code: 200,
          eligibility: "CONDITIONAL_APPROVAL",
          activeLiens: [
            {
              lienId: "ENC-01",
              institution: "Bank of Maharashtra, Uruli Kanchan",
              amount: 450000,
              type: "KCC_LOAN",
              requiresNoc: true
            }
          ],
          titleInjunction: false,
          dilrmpClearanceStatus: "PENDING_EXISTING_NOC"
        };
      }
    },
    {
      id: 'get_geojson',
      method: 'GET',
      path: '/api/v1/cadastral/geojson',
      title: 'Cadastral GeoJSON Vector Boundary Stream',
      description: 'Open standard spatial vector feed for GIS integration (QGIS, GeoServer, Bhuvan, Leaflet).',
      sampleResponse: () => CADASTRAL_GEOJSON
    }
  ];

  const [selectedEndpoint, setSelectedEndpoint] = useState(endpoints[0]);
  const [paramInput, setParamInput] = useState(endpoints[0].defaultParam || '');
  const [bodyInput, setBodyInput] = useState(endpoints[0].defaultBody || '');
  const [apiResponse, setApiResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSelectEndpoint = (ep) => {
    setSelectedEndpoint(ep);
    setParamInput(ep.defaultParam || '');
    setBodyInput(ep.defaultBody || '');
    setApiResponse(null);
  };

  const handleExecute = async () => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 450));
    setApiResponse(selectedEndpoint.sampleResponse(paramInput));
    setIsLoading(false);
  };

  const handleCopyCurl = () => {
    const curl = `curl -X ${selectedEndpoint.method} "https://sih2026.web.app${selectedEndpoint.path.replace(':khasraNumber', paramInput)}" \\\n  -H "Authorization: Bearer DILRMP_API_TOKEN_SAMPLE"`;
    navigator.clipboard.writeText(curl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <span>{t('api_title')}</span>
          <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
            v1.0 DILRMP OpenAPI
          </span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>
          {t('api_sub')}
        </p>
      </div>

      {/* Main Grid: Endpoints List & Interactive Console */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1.5rem' }}>
        {/* Left: Endpoints List */}
        <div className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '0.25rem 0.5rem' }}>
            Available Endpoints
          </div>

          {endpoints.map(ep => {
            const isSelected = selectedEndpoint.id === ep.id;
            return (
              <div
                key={ep.id}
                onClick={() => handleSelectEndpoint(ep)}
                style={{
                  padding: '0.75rem',
                  borderRadius: '6px',
                  background: isSelected ? 'var(--bg-muted)' : 'transparent',
                  border: isSelected ? '1px solid var(--brand-primary)' : '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    padding: '0.15rem 0.4rem',
                    borderRadius: '4px',
                    background: ep.method === 'GET' ? 'var(--status-processing-bg)' : 'var(--status-verified-bg)',
                    color: ep.method === 'GET' ? 'var(--brand-blue)' : 'var(--brand-primary)'
                  }}>
                    {ep.method}
                  </span>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: isSelected ? 'var(--brand-primary)' : 'var(--text-primary)' }}>
                    {ep.title}
                  </span>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                  {ep.path}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Request & Response Console */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  background: selectedEndpoint.method === 'GET' ? '#2563eb' : '#059669',
                  color: '#ffffff'
                }}>
                  {selectedEndpoint.method}
                </span>
                <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.95rem' }}>
                  {selectedEndpoint.path}
                </span>
              </div>

              <button
                onClick={handleCopyCurl}
                className="btn btn-secondary"
                style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
              >
                <Copy size={13} />
                {copied ? "Copied cURL" : "Copy cURL"}
              </button>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
              {selectedEndpoint.description}
            </p>
          </div>

          {/* Param or Body Input */}
          {selectedEndpoint.defaultParam !== undefined && (
            <div>
              <span className="field-label">URL Parameter (:khasraNumber):</span>
              <input
                type="text"
                value={paramInput}
                onChange={e => setParamInput(e.target.value)}
                className="field-input"
                style={{ marginTop: '0.25rem' }}
              />
            </div>
          )}

          {selectedEndpoint.defaultBody !== undefined && (
            <div>
              <span className="field-label">JSON Request Body:</span>
              <textarea
                value={bodyInput}
                onChange={e => setBodyInput(e.target.value)}
                rows={5}
                className="field-input"
                style={{ fontFamily: 'monospace', fontSize: '0.75rem', marginTop: '0.25rem' }}
              />
            </div>
          )}

          {/* Execute Request Button */}
          <button
            onClick={handleExecute}
            disabled={isLoading}
            className="btn btn-primary"
            style={{ width: '180px' }}
          >
            <Send size={15} />
            {isLoading ? "Executing..." : "Execute Request"}
          </button>

          {/* Response Payload Box */}
          {apiResponse && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-primary)' }}>
                  HTTP 200 OK — JSON Response:
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Response time: 42ms</span>
              </div>
              <pre style={{
                background: 'var(--bg-muted)',
                padding: '1rem',
                borderRadius: '6px',
                border: '1px solid var(--border-subtle)',
                overflowX: 'auto',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-primary)',
                lineHeight: 1.4,
                maxHeight: '340px'
              }}>
                {JSON.stringify(apiResponse, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
