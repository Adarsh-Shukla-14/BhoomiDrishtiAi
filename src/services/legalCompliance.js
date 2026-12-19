/**
 * Legal Reference and Preliminary Validation Module
 *
 * This module performs limited local checks on demonstration land-record data.
 *
 * IMPORTANT:
 * - It does not determine legal compliance or title validity.
 * - It does not verify records against government databases.
 * - It does not establish electronic-record admissibility.
 * - It does not generate official certificates or legal declarations.
 * - All findings require appropriate human and professional review.
 */

export const STATUTORY_FRAMEWORKS = [
  {
    act: "Information Technology Act, 2000",
    sections: ["Section 4", "Section 5"],
    title: "Legal Recognition of Electronic Records and Signatures",
    ruleDescription:
      "Reference concerning legal recognition of electronic records and electronic signatures, subject to the Act's provisions and applicable conditions.",
    enforcement: "REFERENCE ONLY",
    complianceStatus: "Not Assessed"
  },
  {
    act: "Bharatiya Sakshya Adhiniyam, 2023",
    sections: ["Section 63"],
    title: "Electronic and Digital Records",
    ruleDescription:
      "Reference concerning admissibility of electronic and digital records. Meeting statutory requirements requires a case-specific assessment; this application does not certify admissibility.",
    enforcement: "REFERENCE ONLY",
    complianceStatus: "Not Assessed"
  },
  {
    act: "Digital Personal Data Protection Act, 2023",
    sections: ["Section 6", "Section 8"],
    title: "Consent and Personal Data Protection Obligations",
    ruleDescription:
      "Reference concerning consent and obligations of Data Fiduciaries, subject to applicability, statutory provisions, rules and exemptions. This application does not establish DPDP compliance.",
    enforcement: "REFERENCE ONLY",
    complianceStatus: "Not Assessed"
  },
  {
    act: "Maharashtra Land Revenue Code, 1966",
    sections: ["Sections 148 to 154"],
    title: "Maharashtra Land Records and Record-of-Rights Provisions",
    ruleDescription:
      "Reference for Maharashtra land-record and record-of-rights procedures. Current applicability and procedural requirements require verification against the applicable law and rules.",
    enforcement: "REFERENCE ONLY",
    complianceStatus: "Not Assessed"
  },
  {
    act: "Uttar Pradesh Revenue Code, 2006",
    sections: ["Sections 31 to 39"],
    title: "Uttar Pradesh Revenue and Land-Record Provisions",
    ruleDescription:
      "Reference for Uttar Pradesh revenue and land-record provisions. The application does not independently verify compliance with state procedures.",
    enforcement: "REFERENCE ONLY",
    complianceStatus: "Not Assessed"
  },
  {
    act: "Registration Act, 1908",
    sections: ["Section 17"],
    title: "Documents Requiring Compulsory Registration",
    ruleDescription:
      "Reference concerning instruments requiring compulsory registration. Whether registration is required depends on the nature of the instrument and applicable law.",
    enforcement: "REFERENCE ONLY",
    complianceStatus: "Not Assessed"
  }
];

/**
 * Performs limited preliminary checks on locally available record data.
 *
 * These checks are indicators for review, not determinations of legal
 * violations, statutory compliance, ownership or title validity.
 */
export function auditLegalCompliance(record) {
  const findings = [];

  if (!record || typeof record !== "object") {
    return {
      isFullyCompliant: false,
      status: "NOT_ASSESSED",
      summary: "No land record is selected. Preliminary checks cannot be performed.",
      findings: [
        {
          act: "Local Record Validation",
          severity: "info",
          status: "NOT_ASSESSED",
          passed: false,
          message: "Select a demonstration land record to view preliminary data checks."
        }
      ]
    };
  }

  // Check 1: Look for an unmasked 12-digit Aadhaar-like value.
  // Detection does not independently establish a statutory violation.
  if (Array.isArray(record.owners)) {
    let unmaskedIdentifierFound = false;

    record.owners.forEach(owner => {
      const raw = String(owner?.aadhaar || "").replace(/\s/g, "");

      if (/^\d{12}$/.test(raw)) {
        unmaskedIdentifierFound = true;
      }
    });

    findings.push({
      act: "Personal Data Review",
      severity: unmaskedIdentifierFound ? "warning" : "info",
      status: unmaskedIdentifierFound ? "CHECK_FAILED" : "CHECK_PASSED",
      passed: !unmaskedIdentifierFound,
      message: unmaskedIdentifierFound
        ? "A 12-digit Aadhaar-like value was detected in the local record. Review the data, restrict exposure and apply appropriate privacy safeguards. This detection is not a legal determination."
        : "No unmasked 12-digit Aadhaar-like value was detected in the available owner fields. This does not establish privacy-law compliance."
    });
  } else {
    findings.push({
      act: "Personal Data Review",
      severity: "info",
      status: "NOT_ASSESSED",
      passed: false,
      message: "Owner information is unavailable or incomplete. Personal-data checks could not be performed."
    });
  }

  // Check 2: Basic record metadata presence.
  // Identifiers and timestamps do not establish electronic-record admissibility.
  const hasRecordId = Boolean(record.id);
  const hasKhasraNumber = Boolean(record.khasraNumber);
  const hasTimestamp = Boolean(record.createdAt || record.verifiedAt);

  const hasBasicMetadata =
    hasRecordId && hasKhasraNumber && hasTimestamp;

  findings.push({
    act: "Electronic Record Metadata",
    severity: hasBasicMetadata ? "info" : "warning",
    status: hasBasicMetadata ? "CHECK_PASSED" : "CHECK_FAILED",
    passed: hasBasicMetadata,
    message: hasBasicMetadata
      ? "Basic record identifier, Khasra number and timestamp are present. Their presence does not establish authenticity, digital signature validity or admissibility under the Bharatiya Sakshya Adhiniyam, 2023."
      : "One or more basic record metadata fields are missing. Review the record identifier, Khasra number and timestamp."
  });

  // Check 3: Search locally supplied encumbrance descriptions for review terms.
  // Keyword detection cannot confirm or rule out a legal encumbrance.
  const encumbrances = Array.isArray(record.encumbrances)
    ? record.encumbrances
    : [];

  const reviewKeywords = [
    "stay",
    "court",
    "injunction",
    "mortgage",
    "lien",
    "encumbrance"
  ];

  const potentialMatches = encumbrances.filter(entry => {
    const description = [
      entry?.type,
      entry?.description,
      entry?.status
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return reviewKeywords.some(keyword =>
      description.includes(keyword)
    );
  });

  if (potentialMatches.length > 0) {
    findings.push({
      act: "Encumbrance and Dispute Review",
      severity: "warning",
      status: "REVIEW_REQUIRED",
      passed: false,
      message: `${potentialMatches.length} locally recorded encumbrance or dispute entr${potentialMatches.length === 1 ? "y" : "ies"} contain terms requiring human review. This keyword match does not establish a court order, legal restriction or transfer prohibition.`
    });
  } else {
    findings.push({
      act: "Encumbrance and Dispute Review",
      severity: "info",
      status: "NOT_ASSESSED",
      passed: false,
      message: "No matching review keywords were detected in the available local entries. This does not establish that the property is free from encumbrances, disputes or legal restrictions."
    });
  }

  return {
    // Retained for compatibility with existing consumers.
    // A preliminary local check must never be interpreted as full legal compliance.
    isFullyCompliant: false,
    status: "REVIEW_REQUIRED",
    summary:
      "Preliminary local data checks only. Legal compliance and title validity have not been established.",
    findings
  };
}

/**
 * Generates a demonstration information summary.
 *
 * Retained under its existing export name for compatibility.
 * This function does NOT generate a Section 65B certificate,
 * an official declaration, a digital signature or legal evidence.
 */
export function generateSection65BDeclaration(record, signingOfficer = "Demo Operator") {
  if (!record || typeof record !== "object") {
    return [
      "ELECTRONIC RECORDS - INFORMATIONAL DEMONSTRATION SUMMARY",
      "",
      "No land record is selected.",
      "",
      "This is not a legal certificate, statutory declaration,",
      "digital signature or certification of electronic evidence."
    ].join("\n");
  }

  return [
    "ELECTRONIC RECORDS - INFORMATIONAL DEMONSTRATION SUMMARY",
    "",
    `Record ID: ${record.id || "Not available"}`,
    `Khasra Number: ${record.khasraNumber || "Not available"}`,
    `Village: ${record.village || "Not available"}`,
    `District: ${record.district || "Not available"}`,
    `Demonstration Operator: ${signingOfficer || "Demo Operator"}`,
    "",
    "LEGAL REFERENCE:",
    "Bharatiya Sakshya Adhiniyam, 2023 - Section 63.",
    "",
    "DISCLAIMER:",
    "This automatically generated text is for software demonstration",
    "and informational purposes only. It is not a certificate under",
    "Section 63 of the Bharatiya Sakshya Adhiniyam, 2023 or Section 65B",
    "of the repealed Indian Evidence Act, 1872.",
    "It does not certify authenticity, integrity, digital signature",
    "validity, statutory compliance or admissibility in court.",
    "Any legal assessment requires independent review of the",
    "applicable law, evidence and prescribed requirements."
  ].join("\n");
}
