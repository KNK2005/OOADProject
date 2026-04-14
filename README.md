# KnowledgeFlow

KnowledgeFlow is a dual-portal Learning Management System (LMS) with separate Instructor and Learner applications. Each portal has its own React frontend and Java (Javalin) backend, with Firebase Realtime Database as the data store.

![Learner Portal](Images/learner1.jpg)
![Instructor Portal](Images/instructor1.jpg)

## What Is Included

- Instructor portal: create and manage courses, view publishing stats, manage course content.
- Learner portal: browse/enroll courses, track progress, view learning dashboard.
- Separate backend services for instructor and learner use cases.
- Firebase integration for auth-related user data and course persistence.

## Repository Structure

```
KnowledgeFlow/
  KnowledgeFlow- Instructor/
    Backend/   # Java + Javalin API on port 7000
    Frontend/  # React app on port 3001
  KnowledgeFlow- Learner/
    Backend/   # Java + Javalin API on port 7001
    Frontend/  # React app on port 3000
  Images/
  README.md
  .gitignore
```

## Tech Stack

- Frontend: React, React Router, Tailwind CSS
- Backend: Java 17+, Maven, Javalin
- Database: Firebase Realtime Database

## Prerequisites

- Java 17 or newer
- Maven 3.8+
- Node.js 18+ and npm
- Firebase project with Realtime Database enabled
- Two valid Firebase service-account JSON files (one for each backend or a shared one for local testing)

## Firebase Setup (Required)

Never commit real credentials. The repository is configured to ignore local credential files.

1. Use the provided templates:
   - KnowledgeFlow- Instructor/Backend/firebase.example.json
   - KnowledgeFlow- Learner/Backend/firebase.example.json
2. Create local credential files (not tracked by git):
   - KnowledgeFlow- Instructor/Backend/firebase.json
   - KnowledgeFlow- Learner/Backend/firebase.json
3. Optional environment variables:
   - FIREBASE_CONFIG_PATH (absolute path to service-account JSON)
   - FIREBASE_DATABASE_URL (override default DB URL detection)

Notes:
- Instructor backend defaults to local firebase.json.
- Learner backend supports FIREBASE_CONFIG_PATH and can also default to local firebase.json.

## Install Dependencies

Run from repository root:

```powershell
npm --prefix "KnowledgeFlow- Learner/Frontend" install
npm --prefix "KnowledgeFlow- Instructor/Frontend" install
```

## Run Locally

Start each service in a separate terminal.

1. Learner Backend (port 7001)

```powershell
Set-Location "KnowledgeFlow- Learner/Backend"
mvn "org.codehaus.mojo:exec-maven-plugin:3.2.0:java" "-Dexec.mainClass=Main"
```

2. Instructor Backend (port 7000)

```powershell
Set-Location "KnowledgeFlow- Instructor/Backend"
mvn "org.codehaus.mojo:exec-maven-plugin:3.2.0:java" "-Dexec.mainClass=Main"
```

3. Learner Frontend (port 3000)

```powershell
Set-Location "KnowledgeFlow- Learner/Frontend"
$env:PORT="3000"
npm start
```

4. Instructor Frontend (port 3001)

```powershell
Set-Location "KnowledgeFlow- Instructor/Frontend"
$env:PORT="3001"
npm start
```

## Build Commands

Backend builds:

```powershell
mvn -f "KnowledgeFlow- Learner/Backend/pom.xml" clean compile
mvn -f "KnowledgeFlow- Instructor/Backend/pom.xml" clean compile
```

Frontend builds:

```powershell
npm --prefix "KnowledgeFlow- Learner/Frontend" run build
npm --prefix "KnowledgeFlow- Instructor/Frontend" run build
```

## API Endpoints Used by Dashboards

Instructor:
- GET /courses?username={username}&search={optional}
- GET /instructors/{username}/dashboard

Learner:
- GET /api/courses?search={optional}
- GET /api/users/{username}/dashboard

## GitHub Readiness

The codebase is configured for safe source-only commits.

Already protected by .gitignore:
- Firebase secrets: **/firebase.json
- Frontend dependencies/builds: **/node_modules, **/build
- Backend artifacts: **/target, **/*.class
- Local env files: **/.env, **/.env.*

Pre-push verification:

```powershell
git status --short
git check-ignore -v "KnowledgeFlow- Instructor/Backend/firebase.json"
git check-ignore -v "KnowledgeFlow- Learner/Backend/firebase.json"
```

If those files appear as ignored and git status only shows source/docs changes, you are safe to commit.

## Recommended Commit and Push Flow

```powershell
git add .
git commit -m "Finalize dashboard APIs, UI integration, and documentation"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Troubleshooting

- 500 from backend APIs:
  - Confirm backend terminal started without startup exceptions.
  - Rebuild: mvn clean compile.
- Frontend cannot fetch data:
  - Verify backend is running on expected ports (7000/7001).
  - Confirm logged-in username exists in Firebase users node.
- Firebase initialization errors:
  - Validate FIREBASE_CONFIG_PATH or local firebase.json location.
  - Confirm service account has access to the configured Firebase project.

## Security Reminder

- Do not commit service account keys.
- Rotate keys immediately if exposed.
- Treat all firebase.json files as local-only secrets.


