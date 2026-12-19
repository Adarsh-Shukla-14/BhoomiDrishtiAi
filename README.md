# BhoomiDrishti AI
### Intelligent Land Record Digitization & Validation System

BhoomiDrishti AI is a Smart India Hackathon 2026 prototype demonstrating land-record digitization, preliminary validation, geospatial analysis, and human review.

> **Status: Prototype / Demonstration.** This is not an official government system and is not affiliated with or endorsed by DILRMP, NIC, or any government department.

## Features
- Land-record dashboard with sample data.
- Document upload and OCR-related preprocessing.
- Human-in-the-loop review interface.
- Preliminary local validation of selected record fields.
- Geospatial polygon area and centroid calculations using Turf.js.
- Application-level audit timeline and CSV export.
- Printable demonstration Record of Rights (RoR) documents.
- Informational legal references and preliminary checks.
- API explorer using simulated local responses.
- Multilingual interface: English, Hindi, Marathi, Gujarati, Telugu, Tamil, and Bengali.
- Demonstration storage workflows.

## Technology Stack
- React and Vite
- JavaScript / JSX and CSS
- Turf.js and Leaflet
- Tesseract.js
- Firebase SDK initialization code
- Oxlint

## Run Locally

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/Adarsh-Shukla-14/BhoomiDrishtiAi.git
cd BhoomiDrishtiAi
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Build and Lint
```bash
npm run build
npm run lint
```

## Implementation Limitations
- OCR extraction is a prototype and some extraction paths use demonstration data.
- Human corrections are stored locally; they do not automatically retrain a model.
- Validation is local and does not verify records against live government registries.
- Geospatial analysis does not establish official cadastral boundaries.
- API responses are simulated; live government, court, and bank integrations are not implemented.
- Role switching is client-side demonstration functionality, not production authentication or authorization.
- Audit entries are not guaranteed to be immutable or tamper-proof.
- Cloud-sync interfaces include demonstration workflows; they do not establish successful cloud uploads.
- Printable RoR documents are not official government-issued or authenticated records.
- Legal references are informational, not legal advice or statutory compliance certification.

## Sample Data and Privacy
Included sample records and personas are fictional demonstration data. Do not treat them as actual land ownership records or official endorsements.

Do not upload real Aadhaar details, personal documents, land records, credentials, or other sensitive information to a public demonstration environment.

## Firebase and Deployment
Firebase configuration and deployment files are intentionally excluded from this public repository. Firebase-related initialization code does not imply production-ready authentication, database, or storage functionality.

The prototype must not be deployed for real citizen or land-record data without a security review, appropriate authentication and authorization, redesigned security rules, and backend validation.

## Security Notice
This project is intended for educational, demonstration, and development purposes. It is not ready for production use with real government or citizen records.

## License
No open-source license has been assigned. All rights remain with their respective copyright holders.
