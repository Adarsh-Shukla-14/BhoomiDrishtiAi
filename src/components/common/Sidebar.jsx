import React from 'react';
import { useLandRecord } from '../../context/LandRecordContext';
import { useAuth } from '../../context/AuthContext';
import { 
  BarChart3, 
  Scan, 
  SplitSquareVertical, 
  ShieldAlert, 
  Map, 
  FileCheck2, 
  History, 
  Terminal,
  Scale,
  Database,
  UserCheck,
  Building
} from 'lucide-react';

export function Sidebar() {
  const { activeTab, setActiveTab, records } = useLandRecord();
  const { currentRole, t } = useAuth();

  const pendingCount = records.filter(r => r.status === 'pending').length;
  const disputedCount = records.filter(r => r.status === 'disputed').length;

  // Adaptive menu items based on role with full multilingual translation!
  let navItems = [];

  if (currentRole === 'citizen') {
    navItems = [
      { id: 'citizen', label: t('nav_citizen'), icon: UserCheck, badge: 'Home' },
      { id: 'gis', label: t('nav_gis'), icon: Map, badge: 'GIS' },
      { id: 'certificates', label: t('nav_certificates'), icon: FileCheck2, badge: 'Sec 65B' },
      { id: 'legal', label: t('nav_legal'), icon: Scale, badge: null }
    ];
  } else if (currentRole === 'tehsildar') {
    navItems = [
      { id: 'tehsildar', label: t('nav_tehsildar'), icon: Building, badge: pendingCount > 0 ? pendingCount : null, badgeColor: '#f59e0b' },
      { id: 'validation', label: t('nav_validation'), icon: ShieldAlert, badge: disputedCount > 0 ? disputedCount : null, badgeColor: '#ef4444' },
      { id: 'hitl', label: t('nav_hitl'), icon: SplitSquareVertical, badge: null },
      { id: 'gis', label: t('nav_gis'), icon: Map, badge: null },
      { id: 'certificates', label: t('nav_certificates'), icon: FileCheck2, badge: null },
      { id: 'legal', label: t('nav_legal'), icon: Scale, badge: null },
      { id: 'audit', label: t('nav_audit'), icon: History, badge: null }
    ];
  } else if (currentRole === 'admin') {
    navItems = [
      { id: 'admin', label: t('nav_admin'), icon: BarChart3, badge: 'NIC' },
      { id: 'storage', label: t('nav_storage'), icon: Database, badge: 'Sync' },
      { id: 'dashboard', label: t('nav_dashboard'), icon: BarChart3, badge: null },
      { id: 'audit', label: t('nav_audit'), icon: History, badge: null },
      { id: 'legal', label: t('nav_legal'), icon: Scale, badge: null },
      { id: 'api', label: t('nav_api'), icon: Terminal, badge: 'v1' }
    ];
  } else {
    // Patwari / Operator default view
    navItems = [
      { id: 'digitization', label: t('nav_digitization'), icon: Scan, badge: 'OCR' },
      { id: 'hitl', label: t('nav_hitl'), icon: SplitSquareVertical, badge: pendingCount > 0 ? pendingCount : null, badgeColor: '#f59e0b' },
      { id: 'validation', label: t('nav_validation'), icon: ShieldAlert, badge: disputedCount > 0 ? disputedCount : null, badgeColor: '#ef4444' },
      { id: 'gis', label: t('nav_gis'), icon: Map, badge: 'GIS' },
      { id: 'certificates', label: t('nav_certificates'), icon: FileCheck2, badge: null },
      { id: 'dashboard', label: t('nav_dashboard'), icon: BarChart3, badge: null },
      { id: 'legal', label: t('nav_legal'), icon: Scale, badge: null }
    ];
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-nav">
        <div style={{ padding: '0.5rem 0.75rem', fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {currentRole.toUpperCase()} WORKSPACE
        </div>

        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} style={{ color: isActive ? 'var(--brand-primary)' : 'inherit' }} />
              <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  padding: '0.15rem 0.45rem',
                  borderRadius: '9999px',
                  background: item.badgeColor ? `${item.badgeColor}18` : 'var(--bg-muted)',
                  color: item.badgeColor || 'var(--text-secondary)',
                  border: `1px solid ${item.badgeColor ? `${item.badgeColor}33` : 'var(--border-subtle)'}`
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Role and Jurisdiction Info Box */}
      <div style={{
        margin: '1rem',
        padding: '0.875rem',
        background: 'var(--bg-muted)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '6px'
      }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
          Active Mode
        </div>
        <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem', textTransform: 'capitalize' }}>
          {currentRole} Mode
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--brand-primary)', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <span>● Local + Firebase SIH2026</span>
        </div>
      </div>
    </aside>
  );
}
