/**
 * BhoomiDrishti AI - Master Land Records & Cadastral GeoJSON Data
 * Tailored for Digital India Land Records Modernization Programme (DILRMP)
 */

export const INITIAL_LAND_RECORDS = [
  {
    id: "REC-MH-2026-247-3",
    documentNumber: "MH-PUN-HAV-247-3",
    documentType: "7/12 (Saat-Bara) Extract",
    state: "Maharashtra",
    district: "Pune",
    tehsil: "Haveli",
    village: "Shindwane",
    surveyNumber: "247",
    hissaNumber: "3",
    khasraNumber: "247/3",
    khataNumber: "1184",
    landClassification: "Agricultural (Unirrigated - Jirayat)",
    tenancyRights: "Bhumidhar Class-1 (Occupant Class-I)",
    totalAreaHa: 1.5000,
    cultivableAreaHa: 1.4500,
    uncultivableAreaHa: 0.0500,
    totalAreaAcres: 3.7065,
    status: "verified", // verified, pending, disputed, processing
    overallConfidence: 96.4,
    owners: [
      { id: "O-1", name: "Tukaram Baburao Patil", fatherOrSpouse: "Baburao Patil", share: 50.0, shareFraction: "1/2", aadhaarHash: "8f4a...92b1", category: "General" },
      { id: "O-2", name: "Suresh Baburao Patil", fatherOrSpouse: "Baburao Patil", share: 25.0, shareFraction: "1/4", aadhaarHash: "3c19...41d7", category: "General" },
      { id: "O-3", name: "Vandana Prakash Jagtap", fatherOrSpouse: "Prakash Jagtap", share: 25.0, shareFraction: "1/4", aadhaarHash: "7b02...11ea", category: "General" }
    ],
    encumbrances: [
      {
        id: "ENC-01",
        type: "Bank Boja (Mortgage Lien)",
        institution: "Bank of Maharashtra, Uruli Kanchan Branch",
        amount: 450000,
        amountText: "₹ 4,50,000/- (Kisan Credit Card Loan)",
        date: "2021-11-02",
        status: "Active Lien"
      }
    ],
    mutations: [
      { id: "MUT-4281", mutationNo: "4281", date: "2018-08-14", sanctioningOfficer: "Tehsildar Haveli", reason: "Legal Heirship (Waras)", status: "Sanctioned" },
      { id: "MUT-5892", mutationNo: "5892", date: "2021-11-02", sanctioningOfficer: "Naib Tehsildar Haveli", reason: "Bank Hypothecation Entry", status: "Sanctioned" },
      { id: "MUT-6104", mutationNo: "6104", date: "2024-01-19", sanctioningOfficer: "Circle Officer", reason: "Sub-division (Pot-Hissa Partition)", status: "Sanctioned" }
    ],
    crops: [
      { season: "Kharif 2025-26", cropName: "Sugarcane (ऊस)", areaHa: 0.9000, irrigation: "Well (विहीर)" },
      { season: "Rabi 2025-26", cropName: "Wheat (गहू)", areaHa: 0.5500, irrigation: "Drip Irrigation" }
    ],
    gisParcelId: "PARCEL-247-3",
    verifiedBy: "Patwari R. K. Shinde (ID: PAT-992)",
    approvedBy: "Tehsildar V. M. Deshmukh (ID: TEH-104)",
    verifiedAt: "2026-02-10T11:45:00Z",
    sampleImage: "/samples/sample_7_12_maharashtra.svg"
  },
  {
    id: "REC-UP-2026-412-1",
    documentNumber: "UP-VAR-PIN-412-1",
    documentType: "Khasra-Khatauni Record (Form 45)",
    state: "Uttar Pradesh",
    district: "Varanasi",
    tehsil: "Pindra",
    village: "Shivpur",
    surveyNumber: "412",
    hissaNumber: "1",
    khasraNumber: "412/1",
    khataNumber: "00214",
    landClassification: "Agricultural (Irrigated)",
    tenancyRights: "Bhumidhar with Transferable Rights (श्रेणी १-क)",
    totalAreaHa: 0.8090,
    cultivableAreaHa: 0.8090,
    uncultivableAreaHa: 0.0000,
    totalAreaAcres: 1.9991,
    status: "verified",
    overallConfidence: 94.8,
    owners: [
      { id: "O-4", name: "Ramprasad Mishra", fatherOrSpouse: "Late Harishankar Mishra", share: 50.0, shareFraction: "1/2", aadhaarHash: "44da...8902", category: "Brahmin" },
      { id: "O-5", name: "Shyama Devi", fatherOrSpouse: "Late Harishankar Mishra", share: 50.0, shareFraction: "1/2", aadhaarHash: "90fe...1476", category: "Brahmin" }
    ],
    encumbrances: [
      {
        id: "ENC-02",
        type: "Bank Hypothecation",
        institution: "State Bank of India, Shivpur Branch",
        amount: 200000,
        amountText: "₹ 2,00,000/- (Crop Loan)",
        date: "2024-07-08",
        status: "Active Lien"
      }
    ],
    mutations: [
      { id: "MUT-741", mutationNo: "741", date: "2023-03-12", sanctioningOfficer: "Tehsildar Pindra", reason: "Inheritance (वरासत)", status: "Sanctioned" }
    ],
    crops: [
      { season: "Kharif 2025-26", cropName: "Paddy (धान)", areaHa: 0.5000, irrigation: "Tube Well" },
      { season: "Rabi 2025-26", cropName: "Mustard (सरसों)", areaHa: 0.3090, irrigation: "Canal" }
    ],
    gisParcelId: "PARCEL-412-1",
    verifiedBy: "Lekhpal S. N. Tiwari (ID: LKP-410)",
    approvedBy: "Sub-Divisional Magistrate (SDM)",
    verifiedAt: "2026-02-18T14:35:00Z",
    sampleImage: "/samples/sample_khasra_up.svg"
  },
  {
    id: "REC-UP-2026-89-1",
    documentNumber: "UP-MEE-SAR-89-1",
    documentType: "Handwritten Mutation Register (Form 6)",
    state: "Uttar Pradesh",
    district: "Meerut",
    tehsil: "Sardhana",
    village: "Rampur",
    surveyNumber: "89",
    hissaNumber: "1",
    khasraNumber: "89/1",
    khataNumber: "102",
    landClassification: "Agricultural (Unirrigated)",
    tenancyRights: "Bhumidhar Class-1",
    totalAreaHa: 0.6300,
    cultivableAreaHa: 0.6300,
    uncultivableAreaHa: 0.0000,
    totalAreaAcres: 1.5568,
    status: "pending", // HITL Pending
    overallConfidence: 74.2, // Low confidence flagged for review
    owners: [
      { id: "O-6", name: "Hakikat Singh", fatherOrSpouse: "Kartar Singh", share: 100.0, shareFraction: "1/1", aadhaarHash: "67df...9912", category: "General" }
    ],
    encumbrances: [],
    mutations: [
      { id: "MUT-343", mutationNo: "343", date: "1984-09-04", sanctioningOfficer: "Naib Tehsildar Sardhana", reason: "Sale Deed (बैनामा No. 1821)", status: "Pending Verification" }
    ],
    crops: [],
    gisParcelId: "PARCEL-89-1",
    verifiedBy: "Pending Verification",
    approvedBy: "Pending",
    verifiedAt: null,
    sampleImage: "/samples/sample_mutation_register.svg"
  },
  {
    id: "REC-MH-2026-247-2",
    documentNumber: "MH-PUN-HAV-247-2",
    documentType: "7/12 (Saat-Bara) Extract",
    state: "Maharashtra",
    district: "Pune",
    tehsil: "Haveli",
    village: "Shindwane",
    surveyNumber: "247",
    hissaNumber: "2",
    khasraNumber: "247/2",
    khataNumber: "1182",
    landClassification: "Government / Disputed Encroachment",
    tenancyRights: "Disputed Title",
    totalAreaHa: 0.7500,
    cultivableAreaHa: 0.5000,
    uncultivableAreaHa: 0.2500,
    totalAreaAcres: 1.8533,
    status: "disputed",
    overallConfidence: 68.5,
    owners: [
      { id: "O-7", name: "Kashinath Dnyanoba More", fatherOrSpouse: "Dnyanoba More", share: 100.0, shareFraction: "1/1", aadhaarHash: "11de...34ae", category: "OBC" }
    ],
    encumbrances: [
      {
        id: "ENC-03",
        type: "Civil Court Stay Order",
        institution: "Civil Court Senior Division Pune (Special Suit 89/2023)",
        amount: 0,
        amountText: "Status Quo Injunction on Title Transfer",
        date: "2023-05-18",
        status: "Active Injunction"
      },
      {
        id: "ENC-04",
        type: "Encroachment Notice",
        institution: "Forest Dept / Revenue Dept Joint Survey",
        amount: 0,
        amountText: "Alleged 0.15 Ha overlap with Forest Compartment 42",
        date: "2025-01-11",
        status: "Notice Issued"
      }
    ],
    mutations: [
      { id: "MUT-5112", mutationNo: "5112", date: "2020-04-10", sanctioningOfficer: "Pending Inquiry", reason: "Partition Suit", status: "Stayed by Court" }
    ],
    crops: [],
    gisParcelId: "PARCEL-247-2",
    verifiedBy: "Patwari R. K. Shinde",
    approvedBy: "Sub-Divisional Officer (SDO)",
    verifiedAt: "2026-01-20T09:15:00Z",
    sampleImage: "/samples/sample_cadastral_map.svg"
  }
];

/**
 * GeoJSON Cadastral Boundary Vectors for Village Shindwane & Surrounds
 * Centered around Pune Haveli: [18.5204, 73.8567] / Uruli Kanchan: [18.4900, 74.1300]
 */
export const CADASTRAL_GEOJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      id: "PARCEL-245",
      properties: {
        khasra: "245",
        survey: "245",
        village: "Shindwane",
        tehsil: "Haveli",
        district: "Pune",
        state: "Maharashtra",
        owner: "Ganpat Rao Shinde",
        registeredAreaHa: 1.1000,
        gisAreaHa: 1.0985,
        status: "verified",
        khata: "940",
        classification: "Agricultural"
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.1280, 18.4920],
            [74.1305, 18.4924],
            [74.1312, 18.4902],
            [74.1284, 18.4898],
            [74.1280, 18.4920]
          ]
        ]
      }
    },
    {
      type: "Feature",
      id: "PARCEL-246",
      properties: {
        khasra: "246",
        survey: "246",
        village: "Shindwane",
        tehsil: "Haveli",
        district: "Pune",
        state: "Maharashtra",
        owner: "Baburao Narayan Patil",
        registeredAreaHa: 1.3000,
        gisAreaHa: 1.3021,
        status: "verified",
        khata: "1120",
        classification: "Agricultural"
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.1305, 18.4924],
            [74.1335, 18.4928],
            [74.1342, 18.4906],
            [74.1312, 18.4902],
            [74.1305, 18.4924]
          ]
        ]
      }
    },
    {
      type: "Feature",
      id: "PARCEL-247-3",
      properties: {
        khasra: "247/3",
        survey: "247",
        hissa: "3",
        village: "Shindwane",
        tehsil: "Haveli",
        district: "Pune",
        state: "Maharashtra",
        owner: "Tukaram Baburao Patil & 2 Others",
        registeredAreaHa: 1.5000,
        gisAreaHa: 1.4988,
        status: "verified",
        khata: "1184",
        classification: "Agricultural (Jirayat)",
        recordId: "REC-MH-2026-247-3"
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.1312, 18.4902],
            [74.1342, 18.4906],
            [74.1350, 18.4880],
            [74.1318, 18.4877],
            [74.1312, 18.4902]
          ]
        ]
      }
    },
    {
      type: "Feature",
      id: "PARCEL-247-1",
      properties: {
        khasra: "247/1",
        survey: "247",
        hissa: "1",
        village: "Shindwane",
        tehsil: "Haveli",
        district: "Pune",
        state: "Maharashtra",
        owner: "Santosh V. Patil",
        registeredAreaHa: 0.9500,
        gisAreaHa: 0.9490,
        status: "verified",
        khata: "1183",
        classification: "Agricultural"
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.1342, 18.4906],
            [74.1370, 18.4910],
            [74.1376, 18.4888],
            [74.1350, 18.4880],
            [74.1342, 18.4906]
          ]
        ]
      }
    },
    {
      type: "Feature",
      id: "PARCEL-247-2",
      properties: {
        khasra: "247/2",
        survey: "247",
        hissa: "2",
        village: "Shindwane",
        tehsil: "Haveli",
        district: "Pune",
        state: "Maharashtra",
        owner: "Kashinath Dnyanoba More",
        registeredAreaHa: 0.7500,
        gisAreaHa: 0.8920, // Notice the discrepancy (>18% mismatch vs registered!)
        status: "disputed",
        khata: "1182",
        classification: "Disputed Encroachment",
        disputeReason: "GIS Polygon Area (0.892 Ha) exceeds Registered Area (0.750 Ha) by 18.9%. Overlaps with stream buffer.",
        recordId: "REC-MH-2026-247-2"
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.1318, 18.4877],
            [74.1350, 18.4880],
            [74.1345, 18.4855],
            [74.1310, 18.4852],
            [74.1318, 18.4877]
          ]
        ]
      }
    },
    {
      type: "Feature",
      id: "PARCEL-248",
      properties: {
        khasra: "248",
        survey: "248",
        village: "Shindwane",
        tehsil: "Haveli",
        district: "Pune",
        state: "Maharashtra",
        owner: "Mahadu Laxman Kolte",
        registeredAreaHa: 1.7500,
        gisAreaHa: 1.7480,
        status: "verified",
        khata: "1205",
        classification: "Agricultural"
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [74.1370, 18.4910],
            [74.1400, 18.4914],
            [74.1408, 18.4886],
            [74.1376, 18.4888],
            [74.1370, 18.4910]
          ]
        ]
      }
    }
  ]
};

/**
 * State and National Modernization Progress Statistics (DILRMP Tracking)
 */
export const STATE_DIGITIZATION_STATS = [
  { state: "Maharashtra", totalVillages: 44198, digitizedVillages: 42910, percentage: 97.1, mapsCadastralDone: 94.2, rorGenerated: "98.5%", disputeCount: 1420 },
  { state: "Uttar Pradesh", totalVillages: 106774, digitizedVillages: 102450, percentage: 95.9, mapsCadastralDone: 91.8, rorGenerated: "96.2%", disputeCount: 4890 },
  { state: "Karnataka", totalVillages: 29340, digitizedVillages: 28890, percentage: 98.4, mapsCadastralDone: 96.5, rorGenerated: "99.1%", disputeCount: 840 },
  { state: "Madhya Pradesh", totalVillages: 54903, digitizedVillages: 51200, percentage: 93.2, mapsCadastralDone: 89.4, rorGenerated: "94.0%", disputeCount: 2310 },
  { state: "Gujarat", totalVillages: 18584, digitizedVillages: 18210, percentage: 97.9, mapsCadastralDone: 96.0, rorGenerated: "98.9%", disputeCount: 650 },
  { state: "Tamil Nadu", totalVillages: 16564, digitizedVillages: 15980, percentage: 96.4, mapsCadastralDone: 93.1, rorGenerated: "97.4%", disputeCount: 1100 }
];

/**
 * Initial Immutable Audit Logs for Transparency & Anti-Corruption Traceability
 */
export const INITIAL_AUDIT_LOGS = [
  {
    id: "LOG-1001",
    timestamp: "2026-02-18T14:35:00Z",
    eventType: "ROR_APPROVAL",
    officerName: "Sub-Divisional Magistrate (SDM)",
    officerRole: "tehsildar",
    recordId: "REC-UP-2026-412-1",
    khasra: "412/1",
    village: "Shivpur",
    district: "Varanasi",
    action: "Digitized RoR Form 45 Certified & Electronically Signed",
    hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    ipAddress: "10.14.88.21"
  },
  {
    id: "LOG-1002",
    timestamp: "2026-02-10T11:45:00Z",
    eventType: "HITL_VERIFICATION_COMPLETE",
    officerName: "Patwari R. K. Shinde",
    officerRole: "patwari",
    recordId: "REC-MH-2026-247-3",
    khasra: "247/3",
    village: "Shindwane",
    district: "Pune",
    action: "Corrected Marathi handwritten owner share and accepted OCR bounds",
    hash: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    ipAddress: "10.12.44.10"
  },
  {
    id: "LOG-1003",
    timestamp: "2026-01-20T09:15:00Z",
    eventType: "DISPUTE_FLAGGED",
    officerName: "Automated Spatial Validation Engine",
    officerRole: "system",
    recordId: "REC-MH-2026-247-2",
    khasra: "247/2",
    village: "Shindwane",
    district: "Pune",
    action: "Polygon Area (0.892 Ha) exceeds Text RoR Area (0.750 Ha) by 18.9%. Flagged for Ground Survey.",
    hash: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
    ipAddress: "127.0.0.1 (System Daemon)"
  }
];

/**
 * Pre-configured Mock Users for Role-Based Access Control
 */
export const RBAC_USERS = {
  admin: {
    uid: "USR-ADM-01",
    name: "Dr. Arvind Subramanian",
    role: "admin",
    designation: "Principal Director, National Land Records Informatics (NIC)",
    jurisdiction: "All India (DILRMP Central Directorate)",
    avatar: "👨‍💼",
    badgeColor: "#8b5cf6"
  },
  tehsildar: {
    uid: "USR-TEH-01",
    name: "V. M. Deshmukh, IAS",
    role: "tehsildar",
    designation: "Executive Revenue Magistrate & Tehsildar",
    jurisdiction: "Haveli Subdivision, Pune District",
    avatar: "⚖️",
    badgeColor: "#3b82f6"
  },
  patwari: {
    uid: "USR-PAT-01",
    name: "Ramesh K. Shinde",
    role: "patwari",
    designation: "Data Verification Operator & Talathi (Patwari)",
    jurisdiction: "Sajja Uruli Kanchan, Haveli, Pune",
    avatar: "📝",
    badgeColor: "#10b981"
  },
  citizen: {
    uid: "USR-CIT-01",
    name: "Tukaram Baburao Patil",
    role: "citizen",
    designation: "Registered Landowner / Farmer",
    jurisdiction: "Khasra 247/3, Shindwane, Pune",
    avatar: "🌾",
    badgeColor: "#f59e0b"
  }
};
