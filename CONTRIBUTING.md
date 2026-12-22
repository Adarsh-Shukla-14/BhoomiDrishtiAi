# Contributing to BhoomiDrishti AI

Thank you for your interest in contributing to BhoomiDrishti AI.

BhoomiDrishti AI is an academic and demonstration project exploring land-record digitization, OCR-related processing, human review, preliminary validation and geospatial visualization.

Contributions that improve the prototype's usability, maintainability, documentation, accessibility and technical quality are welcome.

## 1. Before You Contribute

Before making changes:

1. Read the project README.
2. Review the architecture and module documentation in `docs/`.
3. Check existing issues and pull requests for related work.
4. Understand whether the functionality is implemented, simulated or proposed.
5. Avoid introducing claims that overstate the prototype's capabilities.

For security-related concerns, refer to [SECURITY.md](SECURITY.md).

## 2. Development Prerequisites

Install the following:

- Node.js 20 or later.
- npm.
- Git.
- A code editor such as Visual Studio Code.

The project uses Vite and React.

## 3. Getting Started

### Step 1 — Fork the Repository

Fork the repository on GitHub to your own account.

### Step 2 — Clone Your Fork

Replace the example URL with the URL of your fork.

```bash
git clone https://github.com/YOUR_USERNAME/BhoomiDrishtiAi.git
cd BhoomiDrishtiAi
```

### Step 3 — Install Dependencies

The repository includes a `package-lock.json` file.

Use:

```bash
npm ci
```

This installs dependencies using the committed lockfile.

### Step 4 — Start the Development Server

```bash
npm run dev
```

Vite starts the local development server and displays its URL in the terminal.

Open the displayed URL in your browser.

## 4. Available Commands

| Command | Purpose |
|---|---|
| `npm ci` | Installs dependencies from the lockfile |
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs Oxlint |
| `npm run build` | Creates the production build |
| `npm run preview` | Previews the production build |

Run the lint and build commands before submitting changes.

### Automated Tests

The current package configuration does not define a test script.

Do not assume that automated unit or integration tests are available.

If a contribution introduces a new testing framework, explain the reason, dependencies and validation approach in the pull request.

## 5. Branching Guidelines

Create a separate branch for each meaningful change.

Suggested naming conventions:

| Change type | Example |
|---|---|
| Feature | `feature/document-review` |
| Bug fix | `fix/validation-result` |
| Documentation | `docs/update-architecture` |
| Refactoring | `refactor/storage-service` |
| Maintenance | `chore/dependency-update` |

Avoid making unrelated changes in the same branch.

## 6. Code Contribution Guidelines

Please follow these principles:

### Code Quality

- Follow the existing project structure.
- Prefer clear and descriptive names.
- Keep components focused on their responsibilities.
- Reuse existing utilities where appropriate.
- Avoid unnecessary dependencies.
- Remove unused code and debugging statements.
- Handle errors and invalid input appropriately.

### React Development

- Follow established React component and hook patterns.
- Avoid unnecessary state duplication.
- Keep shared state management consistent with the existing context architecture.
- Ensure that component changes do not unintentionally break existing workflows.

### User Interface

- Maintain consistent visual styling.
- Consider accessibility and responsive layouts.
- Provide clear feedback for user actions.
- Avoid displaying simulated operations as verified external operations.

### Data and Validation

- Use synthetic demonstration data for development.
- Do not introduce real citizen records or confidential documents.
- Keep validation results distinct from official registry verification.
- Clearly identify simulated responses and demonstration outputs.

## 7. Documentation Guidelines

Update documentation when a contribution changes:

- Application architecture.
- Module responsibilities.
- Data flow.
- Setup requirements.
- Available commands.
- Known limitations.
- Security or privacy considerations.

Keep the README and supporting documentation consistent with the actual implementation.

Clearly distinguish:

- Implemented functionality.
- Demonstration or simulated functionality.
- Planned functionality.

Do not describe proposed integrations as completed integrations.

## 8. Security and Privacy

Never commit:

- `.env` files.
- API keys or passwords.
- Private keys or access tokens.
- Firebase service-account credentials.
- Confidential documents.
- Real citizen identity or land-record information.
- Production database backups.

Use synthetic or appropriately anonymized data.

Review `git status` and the final diff before committing.

Refer to `SECURITY.md` for vulnerability reporting and additional precautions.

## 9. Before Submitting a Pull Request

Run the following checks:

```bash
npm run lint
npm run build
```

Review the changes:

```bash
git diff --check
git status
git diff
```

Confirm that:

- The application builds successfully.
- Linting completes successfully.
- No unrelated files are included.
- No secrets or private data are committed.
- Documentation reflects the actual behavior.
- Known limitations are documented.

## 10. Commit Message Guidelines

Use clear, descriptive commit messages.

Suggested prefixes:

| Prefix | Purpose |
|---|---|
| `feat:` | New functionality |
| `fix:` | Bug fix |
| `docs:` | Documentation |
| `refactor:` | Code restructuring |
| `style:` | Presentation or formatting |
| `chore:` | Maintenance |

Examples:

```text
feat: improve document review workflow
fix: handle invalid ownership shares
docs: clarify validation architecture
refactor: organize spatial service
chore: update project dependencies
```

## 11. Pull Request Process

1. Push your feature branch to your fork.
2. Open a pull request against the repository's development target branch.
3. Provide a clear title and description.
4. Explain the motivation and scope of the change.
5. List the files or modules affected.
6. Include relevant screenshots for user-interface changes when appropriate.
7. Describe the validation performed.
8. Mention known limitations or follow-up work.

Keep pull requests focused and reasonably small.

Do not merge changes that have not been reviewed and approved.

## 12. Contribution Scope

Useful contribution areas include:

- Document upload and review workflows.
- OCR extraction and confidence handling.
- Preliminary validation logic.
- Geospatial visualization.
- Application accessibility.
- Error handling.
- Documentation.
- Dependency maintenance.
- Security improvements.
- Automated testing.

Contributions involving real government integrations, legal verification or sensitive data require appropriate authorization and independent review.

## 13. Questions and Discussions

For general questions, proposed improvements and non-sensitive technical discussions, use the repository's GitHub Issues and Discussions features where available.

Please search existing discussions before opening duplicate topics.

Thank you for helping improve BhoomiDrishti AI.
