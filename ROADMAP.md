# BhoomiDrishti AI — Project Roadmap

This roadmap describes the development direction of BhoomiDrishti AI, an academic and demonstration prototype focused on land-record digitization, document review, preliminary validation and geospatial visualization.

It distinguishes the existing prototype foundation from proposed improvements and longer-term possibilities.

The items below are development goals, not delivery commitments. Their scope and priority may change as the project evolves.

## 1. Current Project Foundation

The current prototype includes the following areas:

| Area | Current state |
|---|---|
| Application dashboard | Prototype interface available |
| Document upload | Upload workflow available |
| OCR-related processing | Tesseract integration and demonstration extraction logic |
| Human-in-the-loop review | Editable record review and approval workflow |
| Preliminary validation | Local rule-based and heuristic checks |
| Geospatial visualization | Map visualization using bundled demonstration data |
| Audit trail | Browser-local demonstration event logging |
| Record of Rights (RoR) | Printable demonstration document |
| API explorer | Simulated API responses |
| Storage management | Local export and demonstration storage interface |
| Role-oriented interfaces | Client-side demonstration role switching |

These capabilities should not be interpreted as proof of live government integration, official land-record verification, production-grade authentication or reliable cloud synchronization.

Refer to the README and `docs/` for implementation details and limitations.

## 2. Near-Term Priorities

### 2.1 Improve Document Processing

- Improve actual OCR extraction for supported document formats.
- Separate OCR output from demonstration fallback values.
- Introduce field-level extraction confidence.
- Improve handling of low-quality, rotated and scanned documents.
- Validate PDF and image upload workflows independently.
- Make preprocessing options affect the actual processing pipeline.
- Preserve the human review step before accepting extracted information.

**Goal:** Make document extraction more transparent, measurable and reliable.

### 2.2 Strengthen Human Review

- Improve field-level review and correction workflows.
- Display extraction confidence and validation warnings clearly.
- Preserve correction history.
- Improve handling of incomplete or conflicting information.
- Distinguish user-approved records from independently verified records.

**Goal:** Keep human oversight central to document processing.

### 2.3 Improve Validation Reliability

- Separate deterministic checks from heuristic checks.
- Improve validation error messages and explanations.
- Make validation rules configurable where appropriate.
- Expand test coverage for ownership shares, document fields and boundary cases.
- Clearly distinguish preliminary checks from official registry verification.

**Goal:** Make validation results easier to understand, inspect and maintain.

### 2.4 Improve Geospatial Capabilities

- Improve parcel geometry validation.
- Handle invalid and incomplete geographic data.
- Improve map interaction and visualization.
- Make data provenance and geographic limitations visible.
- Evaluate support for additional geospatial formats.

**Goal:** Improve the reliability and usability of map-based demonstrations.

## 3. Application Engineering and Reliability

### 3.1 Data Persistence

- Define a consistent persistence architecture.
- Implement and verify real cloud synchronization before displaying synchronization success.
- Introduce appropriate loading, success and failure states.
- Handle network failures and retry scenarios.
- Define backup and recovery procedures.

### 3.2 Authentication and Authorization

- Evaluate production-ready authentication.
- Move authorization decisions to trusted backend infrastructure.
- Enforce role-based permissions independently of client-side UI state.
- Review account lifecycle and session handling.
- Test access-control boundaries.

### 3.3 Auditability

- Define a reliable audit event model.
- Record meaningful record changes and review actions.
- Evaluate server-side audit storage.
- Establish appropriate access controls and retention policies.
- Avoid representing browser-local logs as immutable or tamper-proof records.

### 3.4 Testing and Quality Assurance

- Introduce an appropriate automated testing framework.
- Add unit tests for validation and data-processing utilities.
- Add component tests for important user workflows.
- Evaluate integration and end-to-end testing.
- Establish continuous integration checks for linting, builds and tests.

## 4. Security, Privacy and Responsible Data Handling

Before any production or real-world deployment:

- Review authentication and authorization architecture.
- Audit Firebase and cloud storage access policies.
- Restrict access to sensitive documents.
- Introduce appropriate file type, size and content validation.
- Review data retention and deletion procedures.
- Protect sensitive information in logs and exports.
- Conduct security testing before handling real citizen records.
- Establish appropriate privacy and data-governance procedures.

Real citizen records and confidential land documents must not be used as ordinary development or demonstration data.

## 5. Long-Term Possibilities

The following are exploratory directions, not currently established integrations:

- Authorized government land-record system integrations.
- Verified cadastral and parcel data sources.
- Secure document storage and retrieval.
- Backend-supported multi-user workflows.
- Improved multilingual document processing.
- Advanced anomaly detection and duplicate-record analysis.
- More comprehensive geographic analysis.
- Authorized digital verification and legally reviewed document workflows.
- Deployment architecture suitable for controlled pilot evaluation.

Any external integration would require suitable authorization, technical compatibility, security review and validation by the relevant authorities.

## 6. Development Milestones

| Milestone | Intended outcome | Status |
|---|---|---|
| Prototype foundation | Demonstrate the principal application workflows | Existing prototype |
| Documentation and repository quality | Improve project explanation and contribution readiness | In progress |
| Processing reliability | Improve OCR extraction and document handling | Proposed |
| Validation quality | Improve rule accuracy, transparency and test coverage | Proposed |
| Persistence and backend | Establish reliable server-side data operations | Proposed |
| Security hardening | Prepare architecture for controlled real-world evaluation | Proposed |
| Pilot evaluation | Evaluate the system with authorized stakeholders and suitable data | Long-term possibility |

## 7. Scope and Status Policy

This roadmap will be updated as implementation progresses.

A roadmap item should only be marked complete after its implementation has been reviewed and the relevant behavior has been validated.

A planned integration must not be described as an operational integration until it has been implemented, tested and appropriately authorized.

The roadmap does not establish legal compliance, official land-record recognition or government approval.

---

**Project:** BhoomiDrishti AI
**Development stage:** Academic and demonstration prototype
**Roadmap status:** Living document
