/**
 * 3-Tier Automated Validation Engine for Indian Land Records
 * Tier 1: Business Rules & Mathematical Consistency
 * Tier 2: Master Database & DILRMP / LRMS Cross-Verification
 * Tier 3: Duplicate, Encroachment & Fraud Anomaly Detection
 */

import { INITIAL_LAND_RECORDS, CADASTRAL_GEOJSON } from './mockData';

export function runFullValidation(record, allExistingRecords = INITIAL_LAND_RECORDS) {
  const issues = [];
  const checks = [];

  // ==========================================
  // TIER 1: Business Rules & Mathematical Consistency
  // ==========================================

  // Check 1.1: Total Area vs Sum of Cultivable + Uncultivable
  const total = parseFloat(record.totalAreaHa || 0);
  const cult = parseFloat(record.cultivableAreaHa || 0);
  const uncult = parseFloat(record.uncultivableAreaHa || 0);
  const areaSum = parseFloat((cult + uncult).toFixed(4));
  const areaDiff = Math.abs(total - areaSum);

  if (areaDiff > 0.005) {
    issues.push({
      tier: 1,
      severity: "error",
      code: "AREA_SUM_MISMATCH",
      title: "Area Sum Inconsistency",
      message: `Total area (${total} Ha) does not equal sum of Cultivable (${cult} Ha) + Uncultivable (${uncult} Ha). Discrepancy: ${areaDiff.toFixed(4)} Ha.`,
      field: "totalAreaHa"
    });
    checks.push({ name: "Area Mathematical Consistency", passed: false, tier: 1 });
  } else {
    checks.push({ name: "Area Mathematical Consistency", passed: true, tier: 1 });
  }

  // Check 1.2: Ownership Share Percentages Sum to 100%
  if (record.owners && record.owners.length > 0) {
    const totalShare = record.owners.reduce((sum, o) => sum + (parseFloat(o.share) || 0), 0);
    if (Math.abs(totalShare - 100) > 0.5) {
      issues.push({
        tier: 1,
        severity: "error",
        code: "OWNER_SHARE_MISMATCH",
        title: "Ownership Share Split Error",
        message: `Total declared owner shares sum to ${totalShare.toFixed(1)}%, but must equal exactly 100.0%.`,
        field: "owners"
      });
      checks.push({ name: "100% Share Ownership Distribution", passed: false, tier: 1 });
    } else {
      checks.push({ name: "100% Share Ownership Distribution", passed: true, tier: 1 });
    }
  } else {
    issues.push({
      tier: 1,
      severity: "warning",
      code: "NO_OWNERS_FOUND",
      title: "Missing Landowners",
      message: "No registered landowners extracted from document.",
      field: "owners"
    });
    checks.push({ name: "100% Share Ownership Distribution", passed: false, tier: 1 });
  }

  // Check 1.3: Khasra / Survey Number Format
  const khasra = (record.khasraNumber || "").trim();
  const validKhasraRegex = /^(\d+)([\/]\d+)?([\/][\u0900-\u097Fa-zA-Z0-9]+)?$/;
  if (!khasra || !validKhasraRegex.test(khasra)) {
    issues.push({
      tier: 1,
      severity: "warning",
      code: "INVALID_KHASRA_SYNTAX",
      title: "Irregular Khasra / Survey Syntax",
      message: `Extracted Khasra "${khasra}" does not conform to standard revenue cadastral notation (e.g. 247/3 or 412/1).`,
      field: "khasraNumber"
    });
    checks.push({ name: "Cadastral Khasra Syntax", passed: false, tier: 1 });
  } else {
    checks.push({ name: "Cadastral Khasra Syntax", passed: true, tier: 1 });
  }

  // ==========================================
  // TIER 2: Master Database & DILRMP Cross-Verification
  // ==========================================

  // Check 2.1: Village Settlement Hierarchy
  const hasValidHierarchy = record.state && record.district && record.tehsil && record.village;
  if (!hasValidHierarchy) {
    issues.push({
      tier: 2,
      severity: "error",
      code: "INCOMPLETE_JURISDICTION",
      title: "Incomplete Administrative Hierarchy",
      message: "State, District, Tehsil, and Village must all be defined for DILRMP compliance.",
      field: "village"
    });
    checks.push({ name: "DILRMP Revenue Hierarchy", passed: false, tier: 2 });
  } else {
    checks.push({ name: "DILRMP Revenue Hierarchy", passed: true, tier: 2 });
  }

  // Check 2.2: DILRMP Settlement Register Match (Simulated State Registry)
  const isSettlementMatched = (record.district === "Pune" && record.tehsil === "Haveli" && record.village === "Shindwane") ||
                              (record.district === "Varanasi" && record.tehsil === "Pindra" && record.village === "Shivpur") ||
                              (record.district === "Meerut" && record.tehsil === "Sardhana" && record.village === "Rampur");

  if (isSettlementMatched) {
    checks.push({ name: "State Revenue Master Registry Match", passed: true, tier: 2 });
  } else {
    issues.push({
      tier: 2,
      severity: "warning",
      code: "UNMATCHED_SETTLEMENT_RECORD",
      title: "Village Settlement Verification Advisory",
      message: `Jurisdiction (${record.village}, ${record.tehsil}) is outside pre-indexed pilot circles. Manual Tehsildar verification recommended.`,
      field: "tehsil"
    });
    checks.push({ name: "State Revenue Master Registry Match", passed: false, tier: 2 });
  }

  // ==========================================
  // TIER 3: Duplicate, Encroachment & Anomaly Detection
  // ==========================================

  // Check 3.1: Duplicate Khasra Detection
  const duplicates = allExistingRecords.filter(r => 
    r.id !== record.id &&
    r.state?.toLowerCase() === record.state?.toLowerCase() &&
    r.district?.toLowerCase() === record.district?.toLowerCase() &&
    r.tehsil?.toLowerCase() === record.tehsil?.toLowerCase() &&
    r.village?.toLowerCase() === record.village?.toLowerCase() &&
    r.khasraNumber === record.khasraNumber
  );

  if (duplicates.length > 0) {
    issues.push({
      tier: 3,
      severity: "error",
      code: "DUPLICATE_KHASRA_ENTRY",
      title: "Duplicate Parcel Registration Alert",
      message: `A duplicate land record exists for Khasra ${record.khasraNumber} in ${record.village} (Existing Record ID: ${duplicates[0].id}). Potential fraudulent double mutation!`,
      field: "khasraNumber"
    });
    checks.push({ name: "Zero Duplicate Khasra Check", passed: false, tier: 3 });
  } else {
    checks.push({ name: "Zero Duplicate Khasra Check", passed: true, tier: 3 });
  }

  // Check 3.2: Active Encumbrance / Court Stay Alert
  const hasInjunction = record.encumbrances && record.encumbrances.some(e => 
    e.type.toLowerCase().includes('court') || 
    e.type.toLowerCase().includes('stay') || 
    e.status?.toLowerCase().includes('injunction')
  );

  const hasBankLien = record.encumbrances && record.encumbrances.some(e => 
    e.type.toLowerCase().includes('bank') || 
    e.type.toLowerCase().includes('mortgage') ||
    e.type.toLowerCase().includes('boja')
  );

  if (hasInjunction) {
    issues.push({
      tier: 3,
      severity: "error",
      code: "COURT_STAY_ACTIVE",
      title: "Civil Court Injunction Detected",
      message: "An active civil court stay order is registered against this parcel. Mutation & title transfer are strictly prohibited.",
      field: "encumbrances"
    });
    checks.push({ name: "Title Dispute / Injunction Clearance", passed: false, tier: 3 });
  } else if (hasBankLien) {
    issues.push({
      tier: 3,
      severity: "info",
      code: "BANK_MORTGAGE_ACTIVE",
      title: "Active Bank Mortgage Lien",
      message: "Parcel is hypothecated to a banking institution. Bank NOC required before mutation.",
      field: "encumbrances"
    });
    checks.push({ name: "Title Dispute / Injunction Clearance", passed: true, tier: 3 });
  } else {
    checks.push({ name: "Title Dispute / Injunction Clearance", passed: true, tier: 3 });
  }

  // Check 3.3: GIS Cadastral Boundary Overlap / Area Deviation Check
  const matchingGisFeature = CADASTRAL_GEOJSON.features.find(f => 
    f.properties.khasra === record.khasraNumber && 
    f.properties.village?.toLowerCase() === record.village?.toLowerCase()
  );

  if (matchingGisFeature) {
    const gisArea = matchingGisFeature.properties.gisAreaHa;
    const regArea = parseFloat(record.totalAreaHa || 0);
    const variancePct = Math.abs((gisArea - regArea) / (regArea || 1)) * 100;

    if (variancePct > 2.0) {
      issues.push({
        tier: 3,
        severity: "error",
        code: "GIS_AREA_DISCREPANCY",
        title: "GIS Polygon vs. RoR Text Discrepancy",
        message: `Digitized GIS polygon area (${gisArea.toFixed(4)} Ha) deviates by ${variancePct.toFixed(1)}% from registered text area (${regArea.toFixed(4)} Ha). Maximum permitted tolerance is 2.0%.`,
        field: "totalAreaHa"
      });
      checks.push({ name: "Cadastral GIS Spatial Boundary Match", passed: false, tier: 3 });
    } else {
      checks.push({ name: "Cadastral GIS Spatial Boundary Match", passed: true, tier: 3 });
    }
  } else {
    checks.push({ name: "Cadastral GIS Spatial Boundary Match", passed: true, tier: 3 });
  }

  // Calculate Overall Validation Score (0 - 100)
  const totalChecks = checks.length;
  const passedChecks = checks.filter(c => c.passed).length;
  const validationScore = Math.round((passedChecks / totalChecks) * 100);

  const errorCount = issues.filter(i => i.severity === 'error').length;
  const warningCount = issues.filter(i => i.severity === 'warning').length;

  let validationStatus = "verified";
  if (errorCount > 0) {
    validationStatus = hasInjunction ? "disputed" : "pending";
  } else if (warningCount > 0 || validationScore < 85) {
    validationStatus = "pending";
  }

  return {
    score: validationScore,
    status: validationStatus,
    passedChecks,
    totalChecks,
    checks,
    issues,
    hasBlockingErrors: errorCount > 0
  };
}
