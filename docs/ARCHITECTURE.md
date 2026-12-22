# BhoomiDrishti AI — Application Architecture

## 1. Introduction

BhoomiDrishti AI is a React-based web application prototype developed to explore land-record digitization, preliminary validation, human review and geospatial visualization workflows.

The current implementation is primarily frontend-oriented. It uses React components, Context-based application state, service modules, bundled demonstration data and browser-local persistence for selected workflows.

This document describes the architecture currently present in the repository. It does not represent a completed production backend or a deployed government information system.

## 2. Architectural Overview

The application is organized into four broad areas:

1. Presentation layer — React components and user interfaces.
2. Application state layer — React Context providers.
3. Service layer — OCR, validation, geospatial, legal-reference and supporting logic.
4. Data and integration layer — bundled sample data, browser storage and Firebase initialization scaffolding.

```text
+------------------------------------------------------+
|                 User Interface                      |
|                                                      |
| Dashboard | Digitization | Validation | GIS          |
| Audit     | Legal        | RoR        | Role Views   |
| API       | Storage      | Common UI Components     |
+---------------------------+--------------------------+
                            |
                            v
+------------------------------------------------------+
|                 Application State                   |
|                                                      |
| AuthContext          LandRecordContext               |
+---------------------------+--------------------------+
                            |
                            v
+------------------------------------------------------+
|                    Service Layer                     |
|                                                      |
| OCR Engine          Validation Engine                |
| Spatial Service     Legal Compliance                 |
| Internationalization Firebase Initialization         |
| Mock Data                                             |
+---------------------------+--------------------------+
                            |
                            v
+------------------------------------------------------+
|              Data and Integration Layer             |
|                                                      |
| Bundled Sample Data | Browser Local Storage          |
| Simulated API Data  | Firebase SDK Initialization    |
+------------------------------------------------------+
```

The diagram represents logical responsibilities. It does not imply that every module communicates with a remote backend.

## 3. Presentation Layer

The presentation layer is implemented using React and JSX.

The `src/components` directory separates the application into functional modules:

| Directory | Responsibility |
|---|---|
| `api` | API explorer interface |
| `audit` | Audit event viewing and export |
| `certificate` | Demonstration RoR document generation |
| `common` | Shared interface components |
| `dashboard` | Dashboard and overview |
| `digitization` | Document upload and human review |
| `gis` | Map and parcel visualization |
| `legal` | Informational legal-reference interface |
| `roles` | Role-oriented application interfaces |
| `storage` | Storage-management demonstration |
| `validation` | Preliminary validation interface |

Shared interface components are located in `components/common`.

## 4. Application State Layer

The application uses React Context to share selected state across components.

### AuthContext

File: `src/context/AuthContext.jsx`

Responsibilities include:

- Managing the currently selected demonstration user or role.
- Providing role-related application state.
- Supporting role-oriented interface behavior.

The current role-switching implementation is client-side. It must not be considered production authentication or server-side authorization.

### LandRecordContext

File: `src/context/LandRecordContext.jsx`

Provides shared land-record application state to relevant components.

The current prototype uses demonstration records and browser-local state mechanisms for selected workflows. This is not equivalent to a remotely synchronized database.

## 5. Service Layer

Application-specific processing logic is organized under `src/services`.

| Service | File | Responsibility |
|---|---|---|
| OCR | `ocrEngine.js` | OCR-related processing and demonstration field extraction |
| Validation | `validationEngine.js` | Preliminary local validation rules |
| Geospatial | `spatialService.js` | Polygon area and centroid calculations |
| Legal references | `legalCompliance.js` | Informational legal checks and demonstration summaries |
| Internationalization | `i18n.js` | Multilingual interface resources |
| Sample data | `mockData.js` | Bundled demonstration records and related data |
| Firebase | `firebase.js` | Firebase SDK initialization and configuration handling |

### 5.1 OCR Service

The OCR service uses Tesseract.js and supports OCR-related processing workflows.

Important implementation distinction:

- OCR worker initialization is present.
- Some document-processing paths use demonstration extraction values.
- OCR recognition results are not consistently used to populate extracted land-record fields.

Consequently, the current implementation should not be described as a complete automated land-record extraction pipeline.

### 5.2 Validation Service

The validation service contains local checks involving selected record attributes, predefined jurisdiction information, bundled sample records and geospatial data.

These checks are application-level demonstrations. They do not query live government registries or establish legal ownership.

### 5.3 Spatial Service

The spatial service uses Turf.js for selected polygon calculations, including area and centroid operations.

Calculations operate on available demonstration geometry and do not establish official cadastral boundaries.

### 5.4 Legal Reference Service

The legal-reference service provides preliminary informational checks and demonstration summaries.

Its output does not establish legal title, statutory compliance or admissibility of a document as legal evidence.

### 5.5 Firebase Initialization

The Firebase service contains SDK initialization logic and configuration handling.

The current application does not implement verified Firestore document persistence or a complete production authentication and storage workflow.

## 6. Data and Persistence

The prototype uses several data-handling approaches:

### Bundled Demonstration Data

Predefined records and sample geospatial data support local application workflows.

### Browser Storage

Selected application information and corrections are maintained through browser-local storage mechanisms.

Browser-local data is not a centralized or independently backed-up database.

### Simulated API Responses

The API explorer uses local simulated responses rather than live external government or institutional services.

### Firebase Scaffolding

Firebase SDK initialization is present, but this does not establish successful cloud synchronization or Firestore persistence.

## 7. Technology Choices

| Technology | Architectural role |
|---|---|
| React 19 | Component-based interface |
| Vite 6 | Development server and build tooling |
| JavaScript / JSX | Application implementation |
| React Context | Shared application state |
| Tesseract.js | OCR-related processing |
| Turf.js | Geospatial calculations |
| Leaflet | Interactive map visualization |
| Firebase SDK | Integration initialization scaffolding |
| Oxlint | Static linting |

## 8. Current Architectural Boundaries

The current prototype has the following boundaries:

- No verified production backend is implemented.
- Role-based access behavior is client-side.
- Selected persistence is browser-local.
- API explorer responses are simulated.
- OCR extraction includes demonstration paths.
- Validation uses local logic and bundled sample data.
- Firebase initialization does not establish cloud database operations.
- Audit events are not guaranteed to be immutable or tamper-proof.

These boundaries should be considered when evaluating or extending the project.

## 9. Potential Future Architecture

A future production-oriented architecture could introduce:

1. A dedicated backend API.
2. Server-side authentication and authorization.
3. A secure persistent database.
4. Secure document storage and access controls.
5. Reliable OCR processing and human-review workflows.
6. Authorized external registry integrations.
7. Auditable validation and verification services.
8. Automated testing, monitoring and operational logging.

These are proposed development directions, not currently completed features.

## 10. Summary

BhoomiDrishti AI currently follows a modular React frontend architecture supported by Context providers and service modules.

Its primary purpose is to demonstrate how document digitization, preliminary validation, human review and geospatial visualization can be organized into a unified land-record workflow.

The architecture is an educational prototype and requires substantial backend, security, integration and verification work before any real-world deployment.
