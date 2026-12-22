# Security Policy

## 1. Overview

BhoomiDrishti AI is an academic and demonstration prototype developed to explore land-record digitization, preliminary validation, geospatial visualization and related workflows.

The current application is not a production government platform and is not designed for handling confidential citizen records or sensitive land documentation.

This policy describes the project's security considerations and the process for reporting potential vulnerabilities.

## 2. Supported Versions

Security-related updates, where applicable, are intended for the current development version of the repository.

| Version | Security support |
|---|---|
| Current development branch | Best-effort review |
| Older commits and snapshots | No guaranteed support |

As this is an evolving academic prototype, no formal security maintenance SLA is provided.

## 3. Reporting a Vulnerability

Please report suspected security vulnerabilities responsibly.

Preferred reporting approach:

1. Check the repository's GitHub Security tab for a private vulnerability reporting option.
2. If private reporting is available, use it to submit the issue.
3. If private reporting is unavailable, contact the repository maintainer through an appropriate private contact channel listed on their GitHub profile.
4. Do not publish exploit instructions, credentials, private data or sensitive vulnerability details in a public issue or discussion.

When reporting, include:

- A clear description of the suspected vulnerability.
- The affected component or file, if known.
- Steps to reproduce the issue.
- Potential security impact.
- Relevant screenshots or logs after removing sensitive information.
- A suggested mitigation, if available.

Please do not include real citizen records, personal identity documents, passwords, API keys or other confidential information.

## 4. Security Scope and Current Limitations

The current prototype has important security boundaries.

### Authentication and Authorization

- Demonstration role switching is managed on the client side.
- Client-side role selection is not production authentication.
- Demonstration permissions do not constitute server-enforced authorization.
- Production use requires trusted identity management and backend authorization.

### Data Storage

- Selected application data is maintained through browser-local mechanisms.
- Local storage is not a secure centralized database.
- The storage synchronization interface is simulated.
- A successful synchronization message does not establish a verified Firestore write.

### Document Processing

- Uploaded documents are handled by a demonstration workflow.
- OCR-related processing and sample extraction must not be treated as reliable document authentication.
- Real identity documents and confidential land records must not be used in the public demonstration environment.

### External Integrations

- Simulated API responses must not be interpreted as live government or institutional integrations.
- Firebase initialization does not, by itself, establish secure or functional remote persistence.

## 5. Data and Privacy Precautions

Do not commit or publicly upload:

- `.env` files or API credentials.
- Firebase service-account credentials.
- Private keys, access tokens or passwords.
- Real Aadhaar numbers or identity documents.
- Confidential land records or ownership documents.
- Personal information belonging to citizens or other individuals.
- Production database exports or private backups.

Use synthetic or appropriately anonymized demonstration data.

Before publishing configuration files, inspect them for credentials, project-specific identifiers, access policies and other sensitive information.

## 6. Production Security Requirements

Before adapting the prototype for real-world use, a future implementation should undergo an appropriate security review.

Important requirements include:

1. Server-side authentication.
2. Server-enforced role-based authorization.
3. Least-privilege database and storage rules.
4. Secure document upload and storage.
5. File type, size and content validation.
6. Secure handling of credentials and secrets.
7. Appropriate encryption in transit and at rest.
8. Input validation and protection against common web vulnerabilities.
9. Reliable server-side audit logging.
10. Privacy, retention and access-control policies.
11. Dependency vulnerability monitoring.
12. Security testing before deployment.

Existing local Firebase configuration and security rules must be independently reviewed before being used in a public or production environment.

## 7. Responsible Disclosure

Please allow the maintainer a reasonable opportunity to investigate and address a reported issue before publicly disclosing technical details.

Do not exploit vulnerabilities, access other users' information, disrupt services or modify data without authorization.

Security reports should be limited to the minimum testing necessary to demonstrate the suspected issue.

## 8. Scope Disclaimer

This policy does not represent a security certification, penetration-test report, compliance assessment or guarantee of production readiness.

BhoomiDrishti AI remains an academic demonstration prototype. Its use with real government or citizen records requires independent technical, legal, privacy and security review.
