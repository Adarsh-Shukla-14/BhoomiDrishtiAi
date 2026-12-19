import React, { useState } from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import { useI18n } from '../../services/i18n';
import { Search, Download } from 'lucide-react';

export function AuditTrailViewer() {
  const { auditLogs = [] } = useLandRecord();
  const { t } = useI18n();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterEvent, setFilterEvent] = useState('all');

  const filteredLogs = auditLogs.filter(log => {
    const matchesEvent =
      filterEvent === 'all' || log.eventType === filterEvent;

    const query = searchQuery.toLowerCase();

    const searchableFields = [
      log.action,
      log.officerName,
      log.khasra,
      log.recordId,
      log.village,
      log.district
    ];

    const matchesSearch =
      !query ||
      searchableFields.some(value =>
        String(value || '').toLowerCase().includes(query)
      );

    return matchesEvent && matchesSearch;
  });

  const escapeCsvValue = value => {
    const text = String(value ?? '');
    return `"${text.replace(/"/g, '""')}"`;
  };

  const exportAuditCsv = () => {
    const headers = [
      'Log ID',
      'Timestamp',
      'Event Type',
      'Officer',
      'Role',
      'Record ID',
      'Khasra',
      'Village',
      'District',
      'Action Description'
    ];

    const rows = filteredLogs.map(log => [
      log.id,
      log.timestamp,
      log.eventType,
      log.officerName,
      log.officerRole,
      log.recordId,
      log.khasra,
      log.village,
      log.district,
      log.action
    ]);

    const csvContent = [
      headers.map(escapeCsvValue).join(','),
      ...rows.map(row => row.map(escapeCsvValue).join(','))
    ].join('\r\n');

    const blob = new Blob(
      ['\uFEFF', csvContent],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `bhoomidrishti_demo_audit_trail_${Date.now()}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem'
    }}>
      {/* Top Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h2 style={{
            fontSize: '1.35rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem'
          }}>
            <span>{t('audit_title')}</span>

            <span style={{
              fontSize: '0.75rem',
              padding: '0.2rem 0.5rem',
              borderRadius: '4px',
              background: 'rgba(16, 185, 129, 0.15)',
              color: 'var(--brand-emerald)',
              border: '1px solid rgba(16, 185, 129, 0.3)'
            }}>
              Local Demo Event Log
            </span>
          </h2>

          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '0.8125rem'
          }}>
            Local demonstration events stored in this browser.
            These entries are not cryptographically protected or immutable.
          </p>
        </div>

        <button
          onClick={exportAuditCsv}
          className="btn btn-secondary"
          style={{
            padding: '0.45rem 0.85rem',
            fontSize: '0.8125rem'
          }}
        >
          <Download size={14} />
          Export Audit Trail (CSV)
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div
        className="glass-panel"
        style={{
          padding: '1rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap'
        }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={14}
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />

            <input
              type="text"
              value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)}
              placeholder="Search Action, Officer, Khasra..."
              style={{
                padding: '0.4rem 0.75rem 0.4rem 2rem',
                background: 'var(--bg-muted)',
                border: '1px solid var(--border-medium)',
                borderRadius: '6px',
                color: 'var(--text-primary)',
                fontSize: '0.8125rem',
                width: '260px'
              }}
            />
          </div>

          <select
            value={filterEvent}
            onChange={event => setFilterEvent(event.target.value)}
            style={{
              padding: '0.4rem 0.75rem',
              background: 'var(--bg-muted)',
              border: '1px solid var(--border-medium)',
              borderRadius: '6px',
              color: 'var(--text-primary)',
              fontSize: '0.8125rem'
            }}
          >
            <option value="all">All Events</option>
            <option value="DOCUMENT_INGESTED">Document Ingested</option>
            <option value="HITL_FIELD_UPDATE">HITL Field Update</option>
            <option value="TEHSILDAR_APPROVAL">Tehsildar Approval</option>
            <option value="DISPUTE_RAISED">Dispute Raised</option>
            <option value="ROR_APPROVAL">RoR Approval</option>
          </select>
        </div>

        <div style={{
          fontSize: '0.75rem',
          color: 'var(--text-secondary)'
        }}>
          Showing <strong>{filteredLogs.length}</strong> local demonstration events
        </div>
      </div>

      {/* Local Demonstration Event Table */}
      <div
        className="glass-panel"
        style={{
          padding: '1.25rem',
          overflowX: 'auto'
        }}
      >
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '0.8125rem'
        }}>
          <thead>
            <tr style={{
              borderBottom: '1px solid var(--border-medium)',
              textAlign: 'left',
              color: 'var(--text-secondary)'
            }}>
              <th style={{ padding: '0.75rem', fontWeight: 600 }}>
                Timestamp
              </th>

              <th style={{ padding: '0.75rem', fontWeight: 600 }}>
                Event Type
              </th>

              <th style={{ padding: '0.75rem', fontWeight: 600 }}>
                Officer / Role
              </th>

              <th style={{ padding: '0.75rem', fontWeight: 600 }}>
                Parcel / Location
              </th>

              <th style={{ padding: '0.75rem', fontWeight: 600 }}>
                Action Description
              </th>

              <th style={{
                padding: '0.75rem',
                fontWeight: 600,
                fontFamily: 'monospace'
              }}>
                Log ID
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log, index) => {
                const eventType = String(log.eventType || 'UNKNOWN');

                return (
                  <tr
                    key={log.id || `${log.timestamp || 'event'}-${index}`}
                    style={{
                      borderBottom: '1px solid var(--border-subtle)'
                    }}
                  >
                    <td style={{
                      padding: '0.75rem',
                      color: 'var(--text-secondary)',
                      whiteSpace: 'nowrap'
                    }}>
                      {log.timestamp
                        ? new Date(log.timestamp).toLocaleString('en-IN')
                        : 'N/A'}
                    </td>

                    <td style={{ padding: '0.75rem' }}>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        background: eventType.includes('DISPUTE')
                          ? 'var(--status-disputed-bg)'
                          : eventType.includes('APPROVAL')
                            ? 'var(--status-verified-bg)'
                            : 'var(--status-processing-bg)',
                        color: eventType.includes('DISPUTE')
                          ? 'var(--brand-red)'
                          : eventType.includes('APPROVAL')
                            ? 'var(--brand-primary)'
                            : 'var(--brand-blue)'
                      }}>
                        {eventType}
                      </span>
                    </td>

                    <td style={{ padding: '0.75rem' }}>
                      <div style={{
                        fontWeight: 600,
                        color: 'var(--text-primary)'
                      }}>
                        {log.officerName || 'Operator'}
                      </div>

                      <div style={{
                        fontSize: '0.7rem',
                        color: 'var(--text-muted)',
                        textTransform: 'capitalize'
                      }}>
                        {log.officerRole || 'N/A'}
                      </div>
                    </td>

                    <td style={{ padding: '0.75rem' }}>
                      <div style={{ fontWeight: 600 }}>
                        Khasra {log.khasra || 'N/A'}
                      </div>

                      <div style={{
                        fontSize: '0.7rem',
                        color: 'var(--text-muted)'
                      }}>
                        {log.village || 'N/A'}, {log.district || 'N/A'}
                      </div>
                    </td>

                    <td style={{
                      padding: '0.75rem',
                      maxWidth: '350px'
                    }}>
                      {log.action || 'No description available'}
                    </td>

                    <td style={{
                      padding: '0.75rem',
                      fontFamily: 'monospace',
                      fontSize: '0.7rem',
                      color: 'var(--text-secondary)'
                    }}>
                      {log.id || 'N/A'}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    padding: '1.5rem',
                    textAlign: 'center',
                    color: 'var(--text-secondary)'
                  }}
                >
                  No matching demonstration events found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
