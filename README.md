# BhoomiDrishti AI

### Intelligent Land Record Digitization, Preliminary Validation and Geospatial Analysis

BhoomiDrishti AI is a Smart India Hackathon (SIH) 2026 prototype exploring how digital document processing, human-in-the-loop review, preliminary validation and geospatial visualization can support land-record digitization workflows.

The project brings together a role-oriented interface, document-processing demonstrations, local validation logic, geospatial tools and sample land-record data in a single web application.

> **Project status: Prototype / Demonstration**
>
> This repository contains an educational prototype. It is not an official government application, land-record registry or legally authoritative verification system. It is not affiliated with, endorsed by or operated by DILRMP, NIC or any government department.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Context](#problem-context)
- [Project Objectives](#project-objectives)
- [Features and Modules](#features-and-modules)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Getting Started](#getting-started)
- [Available Commands](#available-commands)
- [Implementation Status and Limitations](#implementation-status-and-limitations)
- [Security and Privacy](#security-and-privacy)
- [Future Development](#future-development)
- [Project Structure](#project-structure)
- [License](#license)

---

## Project Overview

Land-record workflows involve documents, ownership information, jurisdictional details, parcel boundaries and administrative review. Digitizing these workflows requires more than extracting text from documents: information must also be reviewed, validated and presented in a way that is understandable to different users.

BhoomiDrishti AI explores this workflow through a modular React application.

The prototype demonstrates:

- A centralized land-record dashboard.
- Document upload and OCR-related processing workflows.
- Human review and correction of extracted fields.
- Preliminary validation of selected record attributes.
- Geospatial visualization and polygon measurements.
- Application-level audit event tracking.
- Demonstration Record of Rights (RoR) document generation.
- Informational legal-reference interfaces.
- A multilingual user interface.
- Simulated API and storage-management workflows.

The application uses sample data and local demonstration logic where live integrations are not available.

## Problem Context

Land-record digitization workflows can involve several interconnected activities:

1. Converting information from physical or scanned documents into digital records.
2. Reviewing extracted information and correcting recognition errors.
3. Checking selected fields for inconsistencies.
4. Visualizing parcel-related geospatial information.
5. Maintaining a traceable record of application-level activities.
6. Presenting information through interfaces suited to different administrative roles.

The prototype explores how these activities can be organized within one application while retaining human review as an important part of the process.

## Project Objectives

- Explore OCR-assisted document digitization.
- Provide a human-in-the-loop verification workflow.
- Demonstrate preliminary, rule-based validation.
- Visualize sample cadastral and parcel-related geospatial information.
- Present role-oriented interfaces for different application users.
- Provide application-level audit history and export functionality.
- Explore multilingual accessibility.
- Establish a modular foundation for future backend and registry integrations.

---

## Features and Modules

### 1. Dashboard

Provides a centralized interface for viewing sample land-record information and navigating the application's major modules.

### 2. Document Digitization

Provides a document-upload interface and OCR-related processing workflow using Tesseract.js.

The prototype explores document preprocessing and field extraction. Some extraction paths use demonstration values rather than reliable OCR-derived land-record information.

### 3. Human-in-the-Loop Verification

Provides an interface for reviewing and editing extracted record fields.

Users can examine information, make corrections and interact with record approval or dispute-related workflows.

Human review is important because automated document recognition may produce incomplete or inaccurate results.

### 4. Preliminary Validation

Implements local validation logic for selected land-record attributes.

The validation workflow explores:

- Mathematical and ownership-share checks.
- Selected record-format checks.
- Jurisdiction-related checks using predefined demonstration data.
- Duplicate and consistency checks against bundled sample records.
- Selected geospatial consistency checks.

These checks are preliminary application-level checks. They do not establish legal ownership or verify records against live government registries.

### 5. Geospatial Visualization

Uses Leaflet for map visualization and Turf.js for selected geospatial calculations.

The prototype includes:

- Sample parcel visualization.
- Polygon area calculations.
- Polygon centroid calculations.
- Geospatial presentation of bundled demonstration data.

Displayed geometries are not official cadastral boundaries.

### 6. Audit Trail

Provides an application-level event timeline with filtering and CSV export functionality.

The current implementation uses browser-local demonstration data. It is not a tamper-proof or independently authenticated audit system.

### 7. Record of Rights (RoR) Demonstration

Provides printable demonstration RoR documents containing sample record information.

Generated documents are explicitly identified as demonstrations and must not be treated as official government-issued records.

The associated QR payload is demonstration metadata, not a digital signature or online verification mechanism.

### 8. Legal Reference Interface

Provides informational legal references and preliminary checks related to the application's land-record workflows.

The interface does not certify statutory compliance, establish title validity or replace professional legal review.

### 9. API Explorer

Provides an interactive interface for exploring example API responses.

The current implementation uses simulated local responses rather than live government, court or banking integrations.

### 10. Role-Oriented Interfaces

Includes interfaces for different demonstration roles, such as:

- Administrator
- Citizen
- Patwari
- Tehsildar

Role switching and associated permissions are client-side demonstration functionality. They are not a substitute for server-side authentication and authorization.

### 11. Storage Management

Provides demonstration storage-management workflows and local JSON export functionality.

The interface should not be interpreted as proof of successful Firebase or cloud synchronization.

### 12. Multilingual Interface

The application includes interface translations for:

- English
- Hindi
- Marathi
- Gujarati
- Telugu
- Tamil
- Bengali

---

## Technology Stack

| Area | Technology |
|---|---|
| Frontend framework | React 19 |
| Development and build tooling | Vite 6 |
| Programming language | JavaScript / JSX |
| Styling | CSS |
| Mapping | Leaflet |
| Geospatial calculations | Turf.js |
| OCR engine | Tesseract.js |
| Firebase integration layer | Firebase JavaScript SDK |
| Icons | Lucide React |
| QR generation | qrcode |
| Linting | Oxlint |
| Package management | npm |

### Key Libraries

- **React:** Component-based user interface development.
- **Vite:** Local development server and production build tooling.
- **Leaflet:** Interactive map visualization.
- **Turf.js:** Geospatial calculations involving polygon geometry.
- **Tesseract.js:** Browser-accessible OCR engine.
- **Firebase SDK:** Firebase initialization and integration scaffolding.
- **Oxlint:** JavaScript and JSX linting.

---

## Application Architecture

The application follows a modular frontend structure.

```text
BhoomiDrishti AI
|
+-- React Application
|   |
|   +-- Components
|   |   +-- Dashboard
|   |   +-- Digitization
|   |   +-- Validation
|   |   +-- GIS
|   |   +-- Audit
|   |   +-- Certificate
|   |   +-- Legal
|   |   +-- API Explorer
|   |   +-- Storage
|   |   +-- Role Interfaces
|   |
|   +-- Context
|   |   +-- Auth Context
|   |   +-- Land Record Context
|   |
|   +-- Services
|       +-- OCR Engine
|       +-- Validation Engine
|       +-- Spatial Service
|       +-- Legal Compliance
|       +-- Firebase Initialization
|       +-- Internationalization
|       +-- Mock Data
|
+-- Public Assets
|
+-- Vite Build System
```

### Architectural Notes

- Components organize the application's user-facing modules.
- React Context provides shared application state.
- Service modules contain selected processing and validation logic.
- Bundled demonstration data supports local workflows.
- Browser storage is used for selected demonstration persistence.
- Firebase initialization code is present, but the current application does not implement verified Firestore document operations.

This architecture describes the current frontend prototype, not a completed production backend architecture.

---

## Getting Started

### Prerequisites

Install the following software:

- Node.js 20 or later
- npm
- Git
- A modern web browser

Verify your installation:

```bash
node --version
npm --version
git --version
```

### 1. Clone the Repository

```bash
git clone https://github.com/Adarsh-Shukla-14/BhoomiDrishtiAi.git
```

### 2. Navigate to the Project

```bash
cd BhoomiDrishtiAi
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Visit:

```text
http://localhost:5173
```

Vite will provide the local development server address in the terminal.

---

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Generates the production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs Oxlint |

Run the production build:

```bash
npm run build
```

Run linting:

```bash
npm run lint
```

---

## Implementation Status and Limitations

Transparency about the current implementation is important.

| Area | Current implementation |
|---|---|
| Dashboard | Local demonstration interface with sample data |
| Document processing | OCR-related workflow with demonstration extraction paths |
| Human review | Local review and correction interface |
| Validation | Preliminary local rules and bundled sample data |
| GIS | Leaflet visualization and Turf.js calculations using sample geometry |
| Audit trail | Browser-local demonstration event log with CSV export |
| RoR generation | Printable demonstration document with non-verification QR metadata |
| Legal references | Informational interface and preliminary local checks |
| API explorer | Simulated local API responses |
| Role management | Client-side role switching and demonstration permissions |
| Storage management | Local export and simulated cloud-sync workflow |
| Firebase | Initialization scaffolding; no verified Firestore document operations in the current application |

### Important Technical Limitations

- OCR extraction is not a complete or production-grade land-record extraction pipeline. Some paths return predefined demonstration values.
- OCR output must not be assumed accurate without human verification.
- Human corrections do not automatically retrain a machine-learning model.
- Validation logic does not connect to live government registries.
- Predefined jurisdiction and parcel data are used in selected checks.
- Geospatial measurements do not establish official cadastral boundaries.
- API responses are simulated; live government, court and banking integrations are not implemented.
- Role-based interfaces do not provide production-grade server-side authorization.
- Audit events are not cryptographically protected or guaranteed to be immutable.
- Cloud-sync interface feedback does not establish that records were successfully uploaded to Firebase.
- Firebase initialization code alone does not constitute a functioning cloud database integration.
- Printable RoR documents are not official government-issued or authenticated records.
- QR codes are not digital signatures or independent verification mechanisms.
- Legal information is not legal advice or statutory compliance certification.

---

## Security and Privacy

This repository is intended for educational, demonstration and development purposes.

### Data Handling

- Bundled records and personas are demonstration data.
- Do not treat sample records as evidence of actual ownership.
- Do not upload real Aadhaar information, personal identity documents, private land records or other sensitive information to a public demonstration environment.
- Never commit API keys, credentials, private configuration files or other secrets.

### Firebase and Cloud Configuration

Firebase-related local configuration and deployment files are excluded from the public repository.

The presence of Firebase SDK initialization code does not imply that production authentication, Firestore persistence or cloud storage has been implemented.

The local Firebase security-rule files are not included as production-ready deployment instructions.

### Production Readiness

Before considering real-world deployment, the project would require:

- A properly designed backend architecture.
- Server-side authentication and authorization.
- Least-privilege access controls.
- Secure document storage.
- Reviewed and tested database and storage security rules.
- Input validation and file-upload restrictions.
- Audit integrity and access monitoring.
- Privacy and data-retention controls.
- Security testing and independent review.
- Appropriate institutional and legal authorization.

**Do not use the current prototype to process real citizen or government land-record data.**

---

## Future Development

The following are potential development directions, not claims of currently implemented functionality.

- Reliable OCR extraction and structured field mapping.
- Improved document preprocessing and confidence-based review.
- Backend-based authentication and authorization.
- Secure persistent database integration.
- Verified cloud document storage.
- Integration with authorized land-record data sources, subject to institutional approval.
- Stronger validation and duplicate-detection workflows.
- Improved audit integrity and traceability.
- Automated test coverage.
- Accessibility and multilingual improvements.
- Production deployment and security hardening.

---

## Project Structure

```text
BhoomiDrishtiAi/
|
+-- public/
|   +-- Static public assets
|
+-- src/
|   +-- assets/
|   +-- components/
|   |   +-- api/
|   |   +-- audit/
|   |   +-- certificate/
|   |   +-- common/
|   |   +-- dashboard/
|   |   +-- digitization/
|   |   +-- gis/
|   |   +-- legal/
|   |   +-- roles/
|   |   +-- storage/
|   |   +-- validation/
|   |
|   +-- context/
|   +-- services/
|
+-- index.html
+-- package.json
+-- package-lock.json
+-- vite.config.js
+-- .gitignore
+-- README.md
```

---

## License

No open-source license has currently been assigned to this repository.

Until a license is added, no additional open-source usage, redistribution or modification permissions should be assumed.
