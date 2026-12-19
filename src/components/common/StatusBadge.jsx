import React from 'react';
import { useI18n } from '../../services/i18n';
import { CheckCircle2, Clock, AlertTriangle, RefreshCw } from 'lucide-react';

export function StatusBadge({ status, className = "" }) {
  const { t } = useI18n();
  const norm = (status || "").toLowerCase();

  if (norm === 'verified') {
    return (
      <span className={`badge badge-verified ${className}`}>
        <CheckCircle2 size={12} />
        {t('status_verified')}
      </span>
    );
  }

  if (norm === 'pending') {
    return (
      <span className={`badge badge-pending ${className}`}>
        <Clock size={12} />
        {t('status_pending')}
      </span>
    );
  }

  if (norm === 'disputed') {
    return (
      <span className={`badge badge-disputed ${className}`}>
        <AlertTriangle size={12} />
        {t('status_disputed')}
      </span>
    );
  }

  return (
    <span className={`badge badge-processing ${className}`}>
      <RefreshCw size={12} className="animate-spin" />
      {t('status_processing')}
    </span>
  );
}
