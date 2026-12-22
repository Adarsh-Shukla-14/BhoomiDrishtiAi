# BhoomiDrishti AI — Module Documentation

## 1. Introduction

BhoomiDrishti AI is organized into functional React modules covering land-record digitization, preliminary validation, geospatial visualization, human review and supporting application workflows.

This document describes the responsibilities and current implementation boundaries of the major modules.

The project is a demonstration prototype. Module descriptions should not be interpreted as claims of production-ready government integration or legally authoritative verification.

## 2. Module Overview

| Module | Source Directory | Primary Responsibility |
|---|---|---|
| Dashboard | `components/dashboard` | Application overview |
| Digitization | `components/digitization` | Document upload and human review |
| Validation | `components/validation` | Preliminary record checks |
| GIS | `components/gis` | Map and parcel visualization |
| Audit | `components/audit` | Application event history |
| Certificate | `components/certificate` | Demonstration RoR output |
| Legal | `components/legal` | Informational legal references |
| API Explorer | `components/api` | Simulated API exploration |
| Roles | `components/roles` | Role-oriented interfaces |
| Storage | `components/storage` | Storage demonstration |
| Common | `components/common` | Shared UI components |

## 3. Dashboard Module

**Primary file:** `DashboardOverview.jsx`

The dashboard provides an overview of the application's sample land-record information and serves as a navigation point for the major workflows.

Responsibilities include:

- Displaying selected application statistics.
- Presenting sample record information.
- Providing access to other application modules.

**Implementation status:** Local demonstration interface using sample application data.

## 4. Digitization Module

**Primary files:**

- `DocumentUpload.jsx`
- `HitlVerification.jsx`

### Document Upload

Provides an interface for selecting and processing land-record documents.

The workflow explores:

- Document selection.
- OCR-related processing.
- Extraction of selected record fields.
- Preparation of information for human review.

The current OCR service uses Tesseract.js, but some field-extraction paths return predefined demonstration values. It should not be described as a complete or reliable automated extraction pipeline.

### Human-in-the-Loop Verification

Provides an interface for reviewing and correcting record information.

The workflow supports:

- Reviewing extracted fields.
- Editing selected information.
- Reviewing ownership-share information.
- Saving corrections.
- Interacting with approval and dispute-related actions.

Corrections are maintained through local demonstration mechanisms. They do not automatically retrain an OCR or machine-learning model.

**Implementation status:** Demonstration upload, review and correction workflows.

## 5. Validation Module

**Primary file:** `ValidationConsole.jsx`

**Supporting service:** `services/validationEngine.js`

This module provides an interface for preliminary validation of selected land-record attributes.

The validation service explores several categories of checks:

### Tier 1 — Local Record Checks

Examples include:

- Mathematical consistency.
- Ownership-share calculations.
- Selected record-format checks.

### Tier 2 — Jurisdiction-Related Checks

Uses predefined demonstration jurisdiction information and pilot-settlement data.

It does not query a live state or government registry.

### Tier 3 — Cross-Record and Spatial Checks

Explores:

- Duplicate detection against bundled records.
- Selected encumbrance-related heuristics.
- Geospatial consistency using available sample geometry.

These checks are preliminary and cannot establish legal title, ownership or official record validity.

**Implementation status:** Local rule-based validation using demonstration data.

## 6. GIS Module

**Primary file:** `CadastralMapViewer.jsx`

**Supporting service:** `services/spatialService.js`

The GIS module provides map-based visualization of sample parcel information.

Technologies:

- Leaflet for map visualization.
- Turf.js for geospatial calculations.
- Bundled GeoJSON demonstration data.

Capabilities include:

- Displaying sample parcel geometry.
- Calculating polygon area.
- Calculating polygon centroid.
- Presenting geospatial information visually.

The displayed geometry is demonstration data and does not establish official cadastral boundaries or surveyed land measurements.

**Implementation status:** Local geospatial visualization and calculations.

## 7. Audit Module

**Primary file:** `AuditTrailViewer.jsx`

The audit module provides an application-level event timeline.

Capabilities include:

- Viewing recorded demonstration events.
- Filtering event information.
- Exporting selected audit information as CSV.

The current implementation uses browser-local data. It does not provide cryptographic integrity, immutable records or an independently authenticated audit service.

**Implementation status:** Browser-local demonstration audit history.

## 8. Certificate Module

**Primary file:** `RorCertificateModal.jsx`

This module generates printable demonstration Record of Rights documents.

The generated output is marked as a demonstration copy and includes disclaimers identifying it as non-official.

The QR payload contains demonstration identifiers or metadata. It is not a digital signature or an independent government verification mechanism.

**Implementation status:** Printable sample document generation.

## 9. Legal Module

**Primary file:** `LegalComplianceView.jsx`

**Supporting service:** `services/legalCompliance.js`

This module presents informational legal references and preliminary application-level checks.

The service includes demonstration summaries and explicitly avoids claiming that legal title or compliance has been established.

Legal output should be treated as informational material, not legal advice or statutory certification.

**Implementation status:** Informational interface and preliminary local checks.

## 10. API Explorer Module

**Primary file:** `ApiExplorer.jsx`

Provides an interface for exploring example API requests and responses.

The current implementation uses simulated local responses and demonstration delays.

It does not establish live integrations with government registries, courts or banking institutions.

**Implementation status:** Simulated API exploration.

## 11. Role-Oriented Interfaces

**Primary files:**

- `AdminConsole.jsx`
- `CitizenPortal.jsx`
- `TehsildarBench.jsx`

The role-oriented module provides different application interfaces for demonstration users.

The broader application also includes Patwari-related role behavior.

These interfaces explore how different users might interact with land-record workflows.

Important distinction:

- Role switching is implemented on the client side.
- Demonstration permissions are not server-enforced authorization.
- No production identity-verification workflow should be assumed.

**Implementation status:** Client-side role-oriented demonstration interfaces.

## 12. Storage Module

**Primary file:** `StorageManager.jsx`

Provides a demonstration interface for storage-related workflows.

The current functionality includes local JSON backup export and a simulated cloud-sync interaction.

The sync interface must not be interpreted as evidence of a successful Firestore write or cloud upload.

Reset-related functionality can remove selected browser-local demonstration data, so it should be used carefully.

**Implementation status:** Local export and simulated synchronization workflow.

## 13. Common Components

**Directory:** `components/common`

This directory contains reusable interface elements used by other modules.

| Component | Responsibility |
|---|---|
| `ConfidenceMeter.jsx` | Confidence-related visual indicator |
| `Navbar.jsx` | Application navigation header |
| `Sidebar.jsx` | Sidebar navigation |
| `StatusBadge.jsx` | Record or workflow status display |

These components help maintain consistent presentation across the application.

## 14. Application Context

**Directory:** `src/context`

### AuthContext.jsx

Manages selected demonstration user and role-related application state.

It does not provide production authentication or server-side authorization.

### LandRecordContext.jsx

Provides shared land-record application state to relevant components.

Selected data persistence is browser-local or demonstration-oriented rather than a verified remote database workflow.

## 15. Supporting Services

**Directory:** `src/services`

| Service | Responsibility |
|---|---|
| `ocrEngine.js` | OCR worker and demonstration field extraction |
| `validationEngine.js` | Local validation rules |
| `spatialService.js` | Geospatial calculations |
| `legalCompliance.js` | Informational legal checks |
| `i18n.js` | Multilingual interface resources |
| `mockData.js` | Sample application data |
| `firebase.js` | Firebase SDK initialization |

## 16. Module Interaction

A simplified application workflow is:

```text
Document Upload
      |
      v
OCR-Related Processing
      |
      v
Human Review and Correction
      |
      v
Preliminary Validation
      |
      v
Record Presentation
      |
      +----------> GIS Visualization
      |
      +----------> Audit Event History
      |
      +----------> Demonstration RoR Output
```

This represents the intended demonstration workflow. It does not imply that all modules are connected to a production backend or that every action is persisted remotely.

## 17. Current Implementation Boundaries

| Capability | Current boundary |
|---|---|
| OCR | Includes demonstration extraction paths |
| Human review | Local correction workflow |
| Validation | Local checks and sample datasets |
| GIS | Bundled demonstration geometry |
| Audit | Browser-local event records |
| RoR | Printable demonstration output |
| Legal | Informational, non-certifying checks |
| API | Simulated responses |
| Roles | Client-side demonstration behavior |
| Storage | Local export and simulated sync |
| Firebase | Initialization scaffolding without verified Firestore operations |

## 18. Summary

The application is divided into modules so that document processing, review, validation, mapping and supporting workflows can be explored independently.

This modular organization provides a foundation for future development while keeping the current prototype's implementation boundaries explicit.
