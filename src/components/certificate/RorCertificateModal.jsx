import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { useLandRecord } from '../../context/LandRecordContext';
import { useI18n } from '../../services/i18n';
import { Printer, X, ShieldCheck } from 'lucide-react';

export function RorCertificateModal() {
  const {
    certificateRecord,
    showCertificateModal,
    setShowCertificateModal
  } = useLandRecord();

  const { t } = useI18n();
  const [qrDataUrl, setQrDataUrl] = useState('');

  const record = certificateRecord;

  useEffect(() => {
    let isActive = true;

    if (!record) {
      setQrDataUrl('');
      return () => {
        isActive = false;
      };
    }

    // This QR contains demonstration identifiers only.
    // It does not provide digital signing or online verification.
    const qrPayload = JSON.stringify({
      type: 'BhoomiDrishti AI demonstration record',
      demoOnly: true,
      verified: false,
      recordId: record.id || null,
      khasra: record.khasraNumber || null,
      khata: record.khataNumber || null,
      village: record.village || null,
      district: record.district || null,
      state: record.state || null
    });

    QRCode.toDataURL(qrPayload, {
      width: 140,
      margin: 1,
      color: {
        dark: '#064e3b',
        light: '#ffffff'
      }
    })
      .then(url => {
        if (isActive) setQrDataUrl(url);
      })
      .catch(error => {
        console.error('Demonstration QR generation failed:', error);
        if (isActive) setQrDataUrl('');
      });

    return () => {
      isActive = false;
    };
  }, [record]);

  if (!showCertificateModal || !record) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={() => setShowCertificateModal(false)}
    >
      <div
        className="certificate-sheet"
        onClick={event => event.stopPropagation()}
      >
        {/* Modal Controls */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.875rem 1.5rem',
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--brand-primary)',
            fontSize: '0.8125rem',
            fontWeight: 600
          }}>
            <ShieldCheck size={16} />
            <span>{t('cert_catalog_title')}</span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={handlePrint}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.85rem',
                borderRadius: '6px',
                background: 'var(--brand-primary)',
                color: '#ffffff',
                border: 'none',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <Printer size={14} />
              Print / Save as PDF
            </button>

            <button
              onClick={() => setShowCertificateModal(false)}
              aria-label="Close certificate preview"
              style={{
                background: 'var(--bg-muted)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                padding: '0.4rem',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Demonstration Certificate Content */}
        <div
          id="printable-certificate"
          style={{ padding: '2rem 2.5rem', position: 'relative' }}
        >
          <div className="cert-watermark">
            DEMONSTRATION COPY
          </div>

          {/* Non-government Demonstration Header */}
          <div
            className="cert-header"
            style={{ padding: 0, paddingBottom: '1.25rem' }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '0.5rem'
            }}>
              <div style={{
                width: '42px',
                height: '42px',
                background: '#047857',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '1.2rem'
              }}>
                BD
              </div>
            </div>

            <div className="cert-title-govt">
              BHOOMIDRISHTI AI - DEMONSTRATION COPY
            </div>

            <div className="cert-title-ror">
              SAMPLE RECORD OF RIGHTS (RoR)
            </div>

            <div style={{
              fontSize: '0.75rem',
              color: '#b91c1c',
              fontWeight: 700,
              textAlign: 'center',
              marginTop: '0.4rem'
            }}>
              NOT AN OFFICIAL GOVERNMENT DOCUMENT
            </div>

            <div style={{
              fontSize: '0.75rem',
              color: '#475569',
              textAlign: 'center',
              marginTop: '0.35rem'
            }}>
              Generated locally using demonstration data.
              Not issued, authenticated or certified by any government authority.
            </div>
          </div>

          {/* Record Reference Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.5rem',
            margin: '1.25rem 0',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '6px',
            padding: '0.75rem 1rem',
            fontSize: '0.8125rem'
          }}>
            <div>
              <span style={{ color: '#64748b', fontSize: '0.7rem' }}>
                District:
              </span>
              <div style={{ fontWeight: 700 }}>
                {record.district || 'N/A'}
              </div>
            </div>

            <div>
              <span style={{ color: '#64748b', fontSize: '0.7rem' }}>
                Tehsil / Taluka:
              </span>
              <div style={{ fontWeight: 700 }}>
                {record.tehsil || 'N/A'}
              </div>
            </div>

            <div>
              <span style={{ color: '#64748b', fontSize: '0.7rem' }}>
                Village:
              </span>
              <div style={{ fontWeight: 700 }}>
                {record.village || 'N/A'}
              </div>
            </div>

            <div>
              <span style={{ color: '#64748b', fontSize: '0.7rem' }}>
                Demo Record ID:
              </span>
              <div style={{
                fontWeight: 700,
                fontFamily: 'monospace',
                color: '#047857'
              }}>
                {record.id || 'N/A'}
              </div>
            </div>
          </div>

          {/* Land Identifiers Table */}
          <table className="cert-table">
            <tbody>
              <tr>
                <th style={{ width: '25%' }}>Survey / Khasra No:</th>
                <td style={{
                  width: '25%',
                  fontWeight: 700,
                  color: '#b91c1c',
                  fontSize: '1rem'
                }}>
                  {record.khasraNumber || 'N/A'}
                </td>

                <th style={{ width: '25%' }}>Khata / Khatuni No:</th>
                <td style={{ width: '25%', fontWeight: 700 }}>
                  {record.khataNumber || 'N/A'}
                </td>
              </tr>

              <tr>
                <th>Total Registered Area:</th>
                <td style={{ fontWeight: 700, color: '#047857' }}>
                  {record.totalAreaHa ?? 'N/A'} Hectares
                  ({record.totalAreaAcres ?? 'N/A'} Acres)
                </td>

                <th>Cultivable Area:</th>
                <td>{record.cultivableAreaHa ?? 'N/A'} Ha</td>
              </tr>

              <tr>
                <th>Land Classification:</th>
                <td>{record.landClassification || 'N/A'}</td>

                <th>Tenancy & Rights:</th>
                <td>{record.tenancyRights || 'N/A'}</td>
              </tr>
            </tbody>
          </table>

          {/* Demonstration Owners Table */}
          <div style={{
            marginTop: '1.25rem',
            marginBottom: '0.5rem',
            fontWeight: 700,
            fontSize: '0.875rem',
            color: '#0f172a'
          }}>
            Sample Landowners & Ownership Shares:
          </div>

          <table className="cert-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Landowner Name</th>
                <th>Father / Spouse Name</th>
                <th>Share Fraction</th>
                <th>Share %</th>
                <th>Entry Type</th>
              </tr>
            </thead>

            <tbody>
              {record.owners && record.owners.length > 0 ? (
                record.owners.map((owner, idx) => (
                  <tr key={idx}>
                    <td>{idx + 1}</td>
                    <td style={{ fontWeight: 600 }}>
                      {owner.name || 'N/A'}
                    </td>
                    <td>{owner.fatherOrSpouse || 'N/A'}</td>
                    <td>{owner.shareFraction || 'N/A'}</td>
                    <td style={{ fontWeight: 700, color: '#047857' }}>
                      {owner.share ?? 'N/A'}%
                    </td>
                    <td>Demonstration entry</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No demonstration owner entries available.</td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Sample Encumbrance Information */}
          {record.encumbrances && record.encumbrances.length > 0 && (
            <div style={{ marginTop: '1rem' }}>
              <div style={{
                fontWeight: 700,
                fontSize: '0.8125rem',
                color: '#991b1b',
                marginBottom: '0.35rem'
              }}>
                Sample Encumbrance / Bank Details - Not Independently Verified:
              </div>

              <table className="cert-table">
                <tbody>
                  {record.encumbrances.map((enc, idx) => (
                    <tr key={idx} style={{ background: '#fef2f2' }}>
                      <td style={{ fontWeight: 600, width: '30%' }}>
                        {enc.type || 'N/A'}
                      </td>
                      <td>
                        {enc.institution || 'N/A'} - {
                          enc.amountText ||
                          (enc.amount != null ? `Rs. ${enc.amount}` : 'N/A')
                        }
                      </td>
                      <td style={{
                        width: '20%',
                        fontWeight: 700,
                        color: '#b91c1c'
                      }}>
                        {enc.status || 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Demonstration Disclaimer */}
          <div style={{
            marginTop: '1.25rem',
            padding: '0.65rem 0.85rem',
            background: '#fff7ed',
            border: '1px solid #fed7aa',
            borderRadius: '6px',
            fontSize: '0.72rem',
            color: '#7c2d12'
          }}>
            <div style={{
              fontWeight: 700,
              marginBottom: '0.2rem'
            }}>
              Demonstration and Data Disclaimer
            </div>

            <div>
              This output is generated by a software demonstration using
              sample data. It is not an official Record of Rights, land-title
              document, government certificate, digitally signed record or
              legal opinion. The displayed ownership, area and encumbrance
              information has not been independently verified against
              government registries or other authoritative sources.
            </div>
          </div>

          {/* Demonstration QR and Footer */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginTop: '1.5rem',
            paddingTop: '1rem',
            borderTop: '2px solid #e2e8f0'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              {qrDataUrl && (
                <img
                  src={qrDataUrl}
                  alt="QR code containing demonstration record identifiers only"
                  style={{
                    width: '95px',
                    height: '95px',
                    border: '1px solid #cbd5e1',
                    borderRadius: '4px'
                  }}
                />
              )}

              <div style={{ fontSize: '0.75rem', color: '#475569' }}>
                <div style={{ fontWeight: 700, color: '#0f172a' }}>
                  Demonstration Record QR
                </div>
                <div>Contains sample record identifiers only.</div>
                <div style={{
                  fontFamily: 'monospace',
                  fontSize: '0.68rem',
                  color: '#b91c1c',
                  marginTop: '0.2rem'
                }}>
                  NOT A VERIFICATION OR SIGNATURE QR
                </div>
              </div>
            </div>

            <div style={{
              textAlign: 'right',
              fontSize: '0.75rem'
            }}>
              <div style={{
                display: 'inline-block',
                border: '1.5px dashed #047857',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                background: '#f0fdf4'
              }}>
                <div style={{ fontWeight: 700, color: '#047857' }}>
                  DEMONSTRATION COPY
                </div>

                <div style={{ color: '#334155' }}>
                  Recorded approver (demo): {record.approvedBy || 'Not specified'}
                </div>

                <div style={{
                  color: '#64748b',
                  fontSize: '0.68rem'
                }}>
                  Preview date: {new Date().toLocaleDateString('en-IN')}
                </div>
              </div>

              <div style={{
                fontSize: '0.68rem',
                color: '#94a3b8',
                marginTop: '0.35rem'
              }}>
                Not issued or digitally signed by a government authority.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
