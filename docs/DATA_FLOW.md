# BhoomiDrishti AI — Data Flow Documentation

## 1. Introduction

This document describes the principal information flows within the BhoomiDrishti AI prototype.

The application explores a land-record workflow involving document selection, OCR-related processing, human review, preliminary validation, geospatial visualization and application-level activity tracking.

The current implementation primarily uses frontend components, local services, bundled demonstration data and browser-local persistence.

This document describes the prototype's behavior. It does not imply a production backend, live government registry connection or legally authoritative verification.

## 2. High-Level Workflow

```text
+----------------------+
|   User Interface     |
|  Document Selection |
+----------+-----------+
           |
           v
+----------------------+
| OCR-Related          |
| Processing           |
+----------+-----------+
           |
           v
+----------------------+
| Extracted / Sample   |
| Record Information   |
+----------+-----------+
           |
           v
+----------------------+
| Human Review         |
| and Corrections      |
+----------+-----------+
           |
           v
+----------------------+
| Preliminary          |
| Validation           |
+----------+-----------+
           |
           v
+----------------------+
| Record Presentation  |
+----------+-----------+
           |
           +-------------------+
           |                   |
           v                   v
+------------------+  +------------------+
| GIS Visualization|  | Audit History    |
+------------------+  +------------------+
           |
           v
+----------------------+
| Demonstration RoR    |
| Document Output      |
+----------------------+
```

The diagram represents a conceptual application workflow. Individual operations may use local demonstration data rather than actual OCR-derived or remotely verified records.

## 3. Document Selection Flow

**Primary component:** `src/components/digitization/DocumentUpload.jsx`

The user begins by selecting a document through the document-upload interface.

The component supports a document-processing demonstration workflow.

The interface includes:

1. Document selection.
2. File information and preview handling.
3. OCR-related processing stages.
4. Extraction-result presentation.
5. Transfer of available information to the review workflow.

File selection does not itself establish that a document is authentic, legally valid or suitable for official land-record processing.

## 4. OCR-Related Processing Flow

**Supporting service:** `src/services/ocrEngine.js`

The OCR service uses Tesseract.js.

The current implementation includes OCR worker initialization and document-processing logic.

However, the actual field-extraction behavior has important limitations:

- OCR recognition is not consistently used to populate the final record fields.
- Some extraction paths return predefined demonstration values.
- Sample output may depend on document filename or path hints.
- Human review remains necessary before treating extracted information as reliable.

Therefore, the data flow should be understood as OCR-related processing followed by demonstration field extraction, not as a complete automated extraction pipeline.

## 5. Human Review and Correction Flow

**Primary component:** `src/components/digitization/HitlVerification.jsx`

After document processing, the review interface allows a user to examine and modify selected record information.

The workflow includes:

1. Displaying extracted or demonstration fields.
2. Reviewing ownership-related information.
3. Editing selected values.
4. Saving corrections.
5. Interacting with approval or dispute-related actions.

Selected corrections are maintained through local application mechanisms.

The correction workflow does not automatically retrain the OCR engine or a machine-learning model.

Human review is a demonstration feature and does not independently authenticate the source document.

## 6. Preliminary Validation Flow

**Primary component:** `src/components/validation/ValidationConsole.jsx`

**Supporting service:** `src/services/validationEngine.js`

Reviewed information can be evaluated using local validation logic.

The validation service explores three broad categories.

### Tier 1 — Record-Level Checks

Examples include:

- Mathematical consistency.
- Ownership-share calculations.
- Selected field-format checks.

These checks evaluate selected values using local application rules.

### Tier 2 — Jurisdiction-Related Checks

Uses predefined jurisdiction and pilot-settlement information.

It does not query a live government or state registry.

### Tier 3 — Cross-Record and Spatial Checks

Explores:

- Duplicate detection against bundled sample records.
- Selected encumbrance-related heuristics.
- Spatial consistency checks using available demonstration geometry.

### Validation Output

Validation results are application-level indicators.

A successful local check must not be interpreted as proof of legal ownership, authenticity or official registry verification.

## 7. Geospatial Data Flow

**Primary component:** `src/components/gis/CadastralMapViewer.jsx`

**Supporting service:** `src/services/spatialService.js`

The GIS module presents available demonstration parcel geometry.

Its general flow is:

1. Obtain available sample geometry.
2. Present parcel information using Leaflet.
3. Use Turf.js for supported geometric calculations.
4. Display polygon area and centroid information.
5. Present the result in the map interface.

The calculations operate on the supplied geometry.

They do not verify official cadastral boundaries, surveyed measurements or legal parcel ownership.

## 8. Application State and Local Persistence

The prototype uses React Context and browser-local mechanisms for selected application state.

### AuthContext

Manages demonstration user and role-related state.

Role switching is client-side and is not production authentication.

### LandRecordContext

Provides shared land-record state to relevant application components.

### Browser Storage

Selected records, corrections or audit-related information may be maintained locally through browser storage.

Local browser data:

- Is associated with the browser environment.
- Is not automatically a centralized database.
- May be lost when browser storage is cleared.
- Does not establish cloud backup or remote synchronization.

## 9. Audit Event Flow

**Primary component:** `src/components/audit/AuditTrailViewer.jsx`

The audit interface presents application-level events recorded by the prototype.

The workflow includes:

1. Accessing available audit event data.
2. Displaying event history.
3. Filtering event information.
4. Exporting audit information as CSV.

The current implementation uses browser-local demonstration data.

The audit interface does not establish cryptographic integrity, immutable storage or independently authenticated event records.

## 10. Record of Rights Output Flow

**Primary component:** `src/components/certificate/RorCertificateModal.jsx`

The RoR demonstration workflow uses available record information to produce a printable sample document.

The output is marked as a demonstration copy and identifies itself as non-official.

Its QR payload contains demonstration metadata rather than a digital signature or independent government verification link.

The generated document must not be represented as an official Record of Rights.

## 11. API Explorer Flow

**Primary component:** `src/components/api/ApiExplorer.jsx`

The API explorer demonstrates request-and-response interactions through simulated local responses.

The current flow does not establish live integration with:

- Government land-record registries.
- Court databases.
- Banking systems.
- External institutional verification services.

Simulated responses must be distinguished from actual remote service responses.

## 12. Storage Management Flow

**Primary component:** `src/components/storage/StorageManager.jsx`

The storage interface includes local backup export and a simulated cloud-sync workflow.

### Local Backup

The application can prepare a JSON export containing available demonstration records and audit information.

The resulting file is a local export, not proof of a secure remote backup.

### Simulated Synchronization

The current synchronization interaction displays demonstration feedback after a delay.

It does not perform a verified Firestore document write.

Consequently, a successful interface message must not be interpreted as confirmation that data has been stored remotely.

## 13. Data Sources and Trust Boundaries

| Data source | Current role | Trust boundary |
|---|---|---|
| User-selected document | Input to document workflow | Authenticity is not independently established |
| OCR-related processing | Recognition-related processing | Extracted fields may be incomplete or demonstration-generated |
| Bundled sample records | Local validation and presentation | Demonstration data only |
| Sample GeoJSON | Map visualization and spatial checks | Not official cadastral data |
| Browser storage | Selected local persistence | Not centralized or tamper-proof |
| Simulated API responses | API explorer demonstration | Not live external data |
| Firebase initialization | Integration scaffolding | Does not prove successful cloud persistence |

## 14. Error and Review Considerations

Document digitization and validation workflows can produce incomplete or inconsistent results.

The prototype should therefore be evaluated with the following considerations:

- OCR output requires human review.
- Missing fields should not be assumed to have been verified.
- Demonstration values must not be mistaken for extracted source information.
- Validation results should be treated as preliminary indicators.
- Geospatial calculations depend on the quality of input geometry.
- Browser-local state should not be treated as a reliable remote backup.
- Simulated API and synchronization responses must remain clearly identified.

## 15. Security and Privacy Considerations

The prototype is not designed for processing real citizen or government land-record information.

Before introducing real records, a future implementation would require:

- Secure document upload and storage.
- Server-side authentication and authorization.
- Strict access controls.
- Input validation and file restrictions.
- Secure persistent data management.
- Appropriate privacy and retention policies.
- Auditable server-side operations.
- Reviewed database and storage security rules.

Do not upload real Aadhaar information, private land records, identity documents or credentials to a public demonstration environment.

## 16. Future Data Flow Improvements

Potential future improvements include:

1. Reliable OCR-derived field extraction.
2. Confidence-based extraction and review.
3. Structured document validation.
4. Backend-managed record persistence.
5. Authorized registry integrations.
6. Secure document storage.
7. Server-side audit logging.
8. Verified remote synchronization.
9. Automated tests for processing and validation.
10. Improved error handling and data provenance.

These improvements are proposed directions, not claims of current functionality.

## 17. Summary

The BhoomiDrishti AI prototype demonstrates an end-to-end concept for organizing land-record digitization workflows.

Its principal flow connects document selection, OCR-related processing, human review, preliminary validation, geospatial presentation and application-level activity history.

The current implementation relies on demonstration data, local processing and simulated integrations in several areas.

Any real-world use would require substantial engineering, security, institutional authorization and independent verification.
