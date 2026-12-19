import React, { createContext, useContext, useState, useEffect } from 'react';
import { RBAC_USERS } from '../services/mockData';
import { getTranslation, SUPPORTED_LANGUAGES } from '../services/i18n';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Default role
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('bhoomidrishti_active_role') || 'patwari';
  });

  // Current language
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    return localStorage.getItem('bhoomidrishti_language') || 'en';
  });

  const currentUser = RBAC_USERS[currentRole] || RBAC_USERS.patwari;

  const switchRole = (newRole) => {
    if (RBAC_USERS[newRole]) {
      setCurrentRole(newRole);
      localStorage.setItem('bhoomidrishti_active_role', newRole);
    }
  };

  const switchLanguage = (langCode) => {
    setCurrentLanguage(langCode);
    localStorage.setItem('bhoomidrishti_language', langCode);
  };

  const t = (key) => getTranslation(currentLanguage, key);

  const hasPermission = (permission) => {
    switch (permission) {
      case 'UPLOAD_DOC':
      case 'RUN_OCR':
      case 'EDIT_HITL':
        return currentRole === 'patwari' || currentRole === 'tehsildar' || currentRole === 'admin';
      case 'APPROVE_ROR':
      case 'SIGN_CERTIFICATE':
      case 'RESOLVE_DISPUTE':
        return currentRole === 'tehsildar' || currentRole === 'admin';
      case 'SYSTEM_CONFIG':
      case 'VIEW_FULL_AUDIT':
        return currentRole === 'admin' || currentRole === 'tehsildar';
      case 'VIEW_PUBLIC_ROR':
      case 'VIEW_GIS_MAP':
        return true;
      default:
        return false;
    }
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      currentRole,
      switchRole,
      currentLanguage,
      switchLanguage,
      supportedLanguages: SUPPORTED_LANGUAGES,
      t,
      hasPermission,
      availableRoles: Object.values(RBAC_USERS)
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
