import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLandRecord } from '../../context/LandRecordContext';
import { 
  Shield, 
  ChevronDown, 
  Check, 
  Sun, 
  Moon, 
  Database, 
  FileCheck, 
  Layers, 
  Globe, 
  HardDrive,
  Scale
} from 'lucide-react';

export function Navbar() {
  const { 
    currentUser, 
    currentRole, 
    switchRole, 
    availableRoles,
    currentLanguage,
    switchLanguage,
    supportedLanguages,
    t
  } = useAuth();

  const { records, setActiveTab } = useLandRecord();
  
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('bhoomi_theme') || 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('bhoomi_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleRoleChange = (role) => {
    switchRole(role);
    setRoleDropdownOpen(false);

    // Automatically adapt view to the persona!
    if (role === 'citizen') {
      setActiveTab('citizen');
    } else if (role === 'tehsildar') {
      setActiveTab('tehsildar');
    } else if (role === 'admin') {
      setActiveTab('admin');
    } else if (role === 'patwari') {
      setActiveTab('digitization');
    }
  };

  const currentLangObj = supportedLanguages.find(l => l.code === currentLanguage) || supportedLanguages[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.nav-dropdown-container')) {
        setRoleDropdownOpen(false);
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="top-navbar">
      <div className="nav-brand">
        <div className="emblem-icon">
          <Layers size={22} />
        </div>
        <div>
          <div className="brand-title">
            {t('brand_title')}
            <span style={{
              fontSize: '0.65rem',
              padding: '0.15rem 0.45rem',
              borderRadius: '4px',
              background: 'rgba(245, 158, 11, 0.18)',
              color: '#f59e0b',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              fontWeight: 700,
              letterSpacing: '0.04em'
            }}>
              {t('badge_sih')}
            </span>
          </div>
          <div className="brand-subtitle">
            {t('brand_sub')}
          </div>
        </div>
      </div>

      <div className="nav-actions">
        {/* Storage / Cloud Status Pill (Clickable -> Opens Storage Manager) */}
        <button 
          onClick={() => setActiveTab('storage')}
          title="Click to view Storage Architecture & Cloud Sync"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.35rem 0.75rem',
            background: 'var(--bg-muted)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            color: 'var(--brand-primary)',
            fontWeight: 600,
            cursor: 'pointer',
            flexShrink: 0,
            whiteSpace: 'nowrap'
          }}
        >
          <span style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            backgroundColor: 'var(--brand-primary)',
            flexShrink: 0
          }} />
          <Database size={13} style={{ flexShrink: 0 }} />
          <span>{t('storage_pill')}</span>
        </button>

        {/* Legal Matrix Button */}
        <button
          onClick={() => setActiveTab('legal')}
          title="Indian Land Revenue Laws & Statutory Compliance (IT Act, MLRC, UPRC)"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.35rem 0.65rem',
            background: 'var(--bg-muted)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            fontWeight: 600,
            cursor: 'pointer',
            flexShrink: 0,
            whiteSpace: 'nowrap'
          }}
        >
          <Scale size={13} style={{ flexShrink: 0 }} />
          <span>{t('statutory_rules')}</span>
        </button>

        {/* Multilingual Language Switcher Dropdown */}
        <div className="nav-dropdown-container" style={{ position: 'relative', flexShrink: 0 }}>
          <button
            onClick={() => {
              setLangDropdownOpen(!langDropdownOpen);
              setRoleDropdownOpen(false);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.4rem',
              padding: '0.38rem 0.75rem',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-medium)',
              borderRadius: '6px',
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              cursor: 'pointer',
              minWidth: '115px',
              flexShrink: 0,
              whiteSpace: 'nowrap'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Globe size={14} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
              <span>{currentLangObj.nativeName}</span>
            </div>
            <ChevronDown size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          </button>

          {langDropdownOpen && (
            <div style={{
              position: 'absolute',
              top: 'calc(100% + 6px)',
              right: 0,
              width: '190px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-medium)',
              borderRadius: '6px',
              boxShadow: 'var(--shadow-md)',
              padding: '0.4rem',
              zIndex: 1000
            }}>
              <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '0.25rem 0.5rem' }}>
                {t('select_language')}
              </div>
              {supportedLanguages.map(l => (
                <button
                  key={l.code}
                  onClick={() => {
                    switchLanguage(l.code);
                    setLangDropdownOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '0.45rem 0.65rem',
                    background: currentLanguage === l.code ? 'var(--bg-muted)' : 'transparent',
                    border: 'none',
                    borderRadius: '4px',
                    color: currentLanguage === l.code ? 'var(--brand-primary)' : 'var(--text-primary)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <span>{l.nativeName} ({l.name})</span>
                  {currentLanguage === l.code && <Check size={14} style={{ color: 'var(--brand-primary)' }} />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle Theme"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          style={{
            background: 'var(--bg-muted)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '6px',
            padding: '0.45rem',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* RBAC Role Switcher Dropdown */}
        <div className="nav-dropdown-container" style={{ position: 'relative', flexShrink: 0 }}>
          <button
            onClick={() => {
              setRoleDropdownOpen(!roleDropdownOpen);
              setLangDropdownOpen(false);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-medium)',
              padding: '0.35rem 0.85rem',
              borderRadius: '6px',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              textAlign: 'left',
              flexShrink: 0,
              whiteSpace: 'nowrap'
            }}
          >
            <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>{currentUser.avatar}</span>
            <div>
              <div style={{ fontSize: '0.8125rem', fontWeight: 600, lineHeight: 1.2 }}>
                {currentUser.name}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                {t('role')}: <strong style={{ color: currentUser.badgeColor, textTransform: 'capitalize' }}>{currentUser.role}</strong>
              </div>
            </div>
            <ChevronDown size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          </button>

          {roleDropdownOpen && (
            <div 
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                width: '300px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-medium)',
                borderRadius: '8px',
                boxShadow: 'var(--shadow-md)',
                padding: '0.5rem',
                zIndex: 1000
              }}
            >
              <div style={{ padding: '0.5rem 0.75rem', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                {t('switch_role_persona')}
              </div>
              {availableRoles.map(user => (
                <button
                  key={user.role}
                  onClick={() => handleRoleChange(user.role)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '0.625rem 0.75rem',
                    background: currentRole === user.role ? 'var(--bg-muted)' : 'transparent',
                    border: 'none',
                    borderRadius: '6px',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    marginTop: '0.25rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                    <span style={{ fontSize: '1.2rem' }}>{user.avatar}</span>
                    <div>
                      <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: user.badgeColor }}>
                        {user.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {user.designation}
                      </div>
                    </div>
                  </div>
                  {currentRole === user.role && <Check size={14} style={{ color: 'var(--brand-primary)' }} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
