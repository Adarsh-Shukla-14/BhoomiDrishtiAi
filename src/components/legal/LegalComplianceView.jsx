import React from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import {
  STATUTORY_FRAMEWORKS,
  auditLegalCompliance,
  generateSection65BDeclaration
} from '../../services/legalCompliance';
import { useI18n } from '../../services/i18n';
import {
  Scale,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Info,
  BookOpen
} from 'lucide-react';

export function LegalComplianceView() {
  const { selectedRecord } = useLandRecord();
  const { t } = useI18n();

  const audit = auditLegalCompliance(selectedRecord);

  const electronicRecordSummary = generateSection65BDeclaration(
    selectedRecord,
    selectedRecord?.approvedBy || "Demo Operator"
  );

  const getFindingIcon = finding => {
    if (finding.status === "CHECK_PASSED") {
      return (
        <CheckCircle2
          size={16}
          style={{ color: 'var(--brand-primary)', flexShrink: 0, marginTop: '2px' }}
        />
      );
    }

    if (
      finding.status === "CHECK_FAILED" ||
      finding.status === "REVIEW_REQUIRED"
    ) {
      return (
        <AlertTriangle
          size={16}
          style={{ color: 'var(--brand-red)', flexShrink: 0, marginTop: '2px' }}
        />
      );
    }

    return (
      <Info
        size={16}
        style={{ color: 'var(--text-secondary)', flexShrink: 0, marginTop: '2px' }}
      />
    );
  };

  const getFindingColor = finding => {
    if (finding.status === "CHECK_PASSED") {
      return 'var(--brand-primary)';
    }

    if (
      finding.status === "CHECK_FAILED" ||
      finding.status === "REVIEW_REQUIRED"
    ) {
      return 'var(--brand-red)';
    }

    return 'var(--text-secondary)';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

      {/* Header */}
      <div>
        <h2
          style={{
            fontSize: '1.4rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            flexWrap: 'wrap'
          }}
        >
          <span>Legal Reference &amp; Preliminary Validation</span>

          <span
            style={{
              fontSize: '0.7rem',
              padding: '0.25rem 0.55rem',
              borderRadius: '4px',
              background: 'rgba(245, 158, 11, 0.12)',
              color: '#d97706',
              border: '1px solid rgba(245, 158, 11, 0.3)'
            }}
          >
            Reference Only
          </span>
        </h2>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Informational statutory references and preliminary checks on locally
          available demonstration land-record data.
        </p>
      </div>

      {/* Preliminary Review Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '1.5rem',
          background: 'rgba(245, 158, 11, 0.07)',
          border: '1px solid rgba(245, 158, 11, 0.25)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: '#b45309',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff'
              }}
            >
              <Scale size={20} />
            </div>

            <div>
              <div style={{ fontSize: '1rem', fontWeight: 700 }}>
                Preliminary Record Review
              </div>

              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {selectedRecord
                  ? `Khasra ${selectedRecord.khasraNumber || 'Not available'} · ${selectedRecord.village || 'Village not available'}, ${selectedRecord.district || 'District not available'}`
                  : 'No land record is currently selected.'}
              </div>
            </div>
          </div>

          <span
            style={{
              padding: '0.4rem 0.75rem',
              borderRadius: '9999px',
              fontSize: '0.7rem',
              fontWeight: 700,
              background: 'rgba(245, 158, 11, 0.15)',
              color: '#d97706',
              border: '1px solid rgba(245, 158, 11, 0.35)'
            }}
          >
            {selectedRecord
              ? 'PRELIMINARY REVIEW — NOT LEGALLY CERTIFIED'
              : 'NOT ASSESSED'}
          </span>
        </div>

        <p
          style={{
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)',
            marginBottom: '1rem',
            lineHeight: 1.6
          }}
        >
          {audit.summary}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {audit.findings.map((finding, idx) => (
            <div
              key={`${finding.act}-${idx}`}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                fontSize: '0.8125rem',
                background: 'var(--bg-muted)',
                padding: '0.65rem 0.85rem',
                borderRadius: '6px',
                border: '1px solid var(--border-subtle)'
              }}
            >
              {getFindingIcon(finding)}

              <div>
                <strong style={{ color: getFindingColor(finding) }}>
                  [{finding.act}] {finding.status}:
                </strong>{' '}
                {finding.message}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Electronic Records Informational Summary */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            marginBottom: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <FileText size={18} style={{ color: 'var(--brand-primary)' }} />
          Electronic Records — Informational Summary
        </h3>

        <p
          style={{
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)',
            marginBottom: '0.75rem',
            lineHeight: 1.6
          }}
        >
          This demonstration summary displays available local record metadata
          and provides a general legal reference. It is not an official
          certificate, statutory declaration, digital signature or
          certification of electronic evidence.
        </p>

        <pre
          style={{
            background: 'var(--bg-muted)',
            padding: '1.25rem',
            borderRadius: '6px',
            border: '1px solid var(--border-subtle)',
            borderLeft: '4px solid var(--brand-primary)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8125rem',
            color: 'var(--text-primary)',
            whiteSpace: 'pre-wrap',
            overflowWrap: 'anywhere',
            lineHeight: 1.6
          }}
        >
          {electronicRecordSummary}
        </pre>
      </div>

      {/* Statutory Reference Grid */}
      <div>
        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <BookOpen size={18} style={{ color: 'var(--brand-primary)' }} />
          Statutory Reference Library
        </h3>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.25rem'
          }}
        >
          {STATUTORY_FRAMEWORKS.map((law, idx) => (
            <div
              key={`${law.act}-${idx}`}
              className="glass-panel"
              style={{
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                  flexWrap: 'wrap'
                }}
              >
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--brand-primary)',
                    textTransform: 'uppercase'
                  }}
                >
                  {law.sections.join(' · ')}
                </span>

                <span
                  style={{
                    fontSize: '0.65rem',
                    padding: '0.2rem 0.45rem',
                    borderRadius: '4px',
                    background: 'rgba(107, 114, 128, 0.12)',
                    color: 'var(--text-secondary)',
                    fontWeight: 700
                  }}
                >
                  {law.complianceStatus}
                </span>
              </div>

              <div
                style={{
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: 'var(--text-primary)'
                }}
              >
                {law.act}
              </div>

              <div
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)'
                }}
              >
                {law.title}
              </div>

              <p
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5
                }}
              >
                {law.ruleDescription}
              </p>

              <span
                style={{
                  alignSelf: 'flex-start',
                  marginTop: '0.25rem',
                  fontSize: '0.65rem',
                  padding: '0.2rem 0.45rem',
                  borderRadius: '4px',
                  background: 'rgba(107, 114, 128, 0.12)',
                  color: 'var(--text-secondary)',
                  fontWeight: 700
                }}
              >
                {law.enforcement}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Legal Disclaimer */}
      <div
        style={{
          padding: '1rem 1.25rem',
          borderRadius: '8px',
          background: 'var(--bg-muted)',
          border: '1px solid var(--border-subtle)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: 700,
            fontSize: '0.85rem',
            marginBottom: '0.5rem'
          }}
        >
          <Info size={16} />
          Important Legal Disclaimer
        </div>

        <p
          style={{
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6
          }}
        >
          This module is a software demonstration and preliminary data-review
          aid. It does not provide legal advice, determine ownership or title,
          establish statutory compliance, verify government records, or certify
          electronic evidence. Statutory references and their applicability
          should be independently checked against current legislation, rules
          and competent legal or revenue authorities before any real-world use.
        </p>
      </div>
    </div>
  );
}
