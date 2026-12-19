import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_LAND_RECORDS, INITIAL_AUDIT_LOGS, CADASTRAL_GEOJSON } from '../services/mockData';
import { runFullValidation } from '../services/validationEngine';
import { recordHumanCorrection } from '../services/ocrEngine';

const LandRecordContext = createContext();

const STORAGE_KEY_RECORDS = "bhoomidrishti_land_records";
const STORAGE_KEY_LOGS = "bhoomidrishti_audit_logs";

export function LandRecordProvider({ children }) {
  // Initialize land records from localStorage or initial dataset
  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_RECORDS);
      return saved ? JSON.parse(saved) : INITIAL_LAND_RECORDS;
    } catch {
      return INITIAL_LAND_RECORDS;
    }
  });

  // Initialize audit logs
  const [auditLogs, setAuditLogs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LOGS);
      return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
    } catch {
      return INITIAL_AUDIT_LOGS;
    }
  });

  const [selectedRecordId, setSelectedRecordId] = useState("REC-MH-2026-247-3");
  const [selectedGisParcelId, setSelectedGisParcelId] = useState("PARCEL-247-3");
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, digitization, hitl, validation, gis, certificates, audit, api
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [certificateRecord, setCertificateRecord] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_RECORDS, JSON.stringify(records));
    } catch (e) {
      console.warn("Storage write failed", e);
    }
  }, [records]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(auditLogs));
    } catch (e) {
      console.warn("Storage write failed", e);
    }
  }, [auditLogs]);

  const selectedRecord = records.find(r => r.id === selectedRecordId) || records[0];

  // Add an audit log event
  const addAuditLog = (eventType, action, officerName, officerRole, recordId, details = {}) => {
    const newLog = {
      id: "LOG-" + Date.now().toString().slice(-5),
      timestamp: new Date().toISOString(),
      eventType,
      officerName: officerName || "Operator",
      officerRole: officerRole || "patwari",
      recordId: recordId || selectedRecordId,
      khasra: details.khasra || selectedRecord?.khasraNumber || "N/A",
      village: details.village || selectedRecord?.village || "N/A",
      district: details.district || selectedRecord?.district || "N/A",
      action,
    };

    setAuditLogs(prev => [newLog, ...prev]);
    return newLog;
  };

  // Add newly uploaded & digitized record
  const addRecord = (newRec, officer) => {
    // Run automated validation
    const validation = runFullValidation(newRec, records);
    const enrichedRec = {
      ...newRec,
      id: newRec.id || ("REC-" + Date.now().toString().slice(-6)),
      status: validation.status,
      validationScore: validation.score,
      validationIssues: validation.issues,
      createdAt: new Date().toISOString()
    };

    setRecords(prev => [enrichedRec, ...prev]);
    setSelectedRecordId(enrichedRec.id);

    addAuditLog("DOCUMENT_INGESTED", `Digitized document ${enrichedRec.documentNumber} (${enrichedRec.khasraNumber}) with OCR confidence ${enrichedRec.overallConfidence}%`, officer?.name, officer?.role, enrichedRec.id, {
      khasra: enrichedRec.khasraNumber,
      village: enrichedRec.village,
      district: enrichedRec.district
    });

    return enrichedRec;
  };

  // Update existing record (e.g. from HITL corrections)
  const updateRecord = (id, updatedFields, officer, originalExtraction = null) => {
    setRecords(prev => prev.map(rec => {
      if (rec.id !== id) return rec;

      const merged = { ...rec, ...updatedFields };
      // Re-run validation
      const validation = runFullValidation(merged, prev);
      merged.status = validation.status;
      merged.validationScore = validation.score;
      merged.validationIssues = validation.issues;
      merged.lastModifiedAt = new Date().toISOString();
      return merged;
    }));

    if (originalExtraction) {
      recordHumanCorrection(originalExtraction, updatedFields, officer?.name);
    }

    addAuditLog("HITL_FIELD_UPDATE", `Corrected land record fields for Khasra ${updatedFields.khasraNumber || selectedRecord?.khasraNumber}`, officer?.name, officer?.role, id);
  };

  // Tehsildar approval action
  const approveRecord = (id, officer) => {
    setRecords(prev => prev.map(r => {
      if (r.id === id) {
        return {
          ...r,
          status: "verified",
          approvedBy: officer?.name || "Tehsildar",
          approvedAt: new Date().toISOString()
        };
      }
      return r;
    }));

    addAuditLog("TEHSILDAR_APPROVAL", `Demonstration approval action recorded for ${officer?.name || "Revenue Officer"}`, officer?.name, officer?.role, id);
  };

  // Flag Dispute action
  const flagDispute = (id, reason, officer) => {
    setRecords(prev => prev.map(r => {
      if (r.id === id) {
        return {
          ...r,
          status: "disputed",
          disputeReason: reason,
          flaggedBy: officer?.name || "Revenue Authority",
          flaggedAt: new Date().toISOString()
        };
      }
      return r;
    }));

    addAuditLog("DISPUTE_RAISED", `Dispute flagged: ${reason}`, officer?.name, officer?.role, id);
  };

  // View Certificate
  const openCertificate = (record) => {
    setCertificateRecord(record || selectedRecord);
    setShowCertificateModal(true);
  };

  return (
    <LandRecordContext.Provider value={{
      records,
      auditLogs,
      selectedRecord,
      selectedRecordId,
      setSelectedRecordId,
      selectedGisParcelId,
      setSelectedGisParcelId,
      activeTab,
      setActiveTab,
      addRecord,
      updateRecord,
      approveRecord,
      flagDispute,
      openCertificate,
      showCertificateModal,
      setShowCertificateModal,
      certificateRecord
    }}>
      {children}
    </LandRecordContext.Provider>
  );
}

export const useLandRecord = () => useContext(LandRecordContext);

