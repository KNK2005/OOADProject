# KnowledgeFlow

**Knowledge Flow** is a full-featured Learning Management System (LMS) designed with two separate web portals for Learners and Instructors. It follows the **Model-View-Controller (MVC)** architecture and is powered by a **Javalin backend**.

![Image1](Images/learner1.jpg)
![Image2](Images/instructor1.jpg)
---

## Features

- User authentication (learners & instructors)
- Course creation, enrollment & management
- Assignment uploads and grading
- Progress tracking & analytics
- Certification on course completion

---

## Tech Stack

- **Backend:** [Javalin](https://javalin.io/), Java 17+, MVC architecture
- **Frontend:**
  - React, Tailwind CSS
- **Database:** Firebase
- **Build Tool:** Maven 

---

## Secure Setup

This project uses Firebase service-account credentials for both backends. Do not commit real service-account JSON files.

1. Keep your real credentials in local-only files named `firebase.json` inside each backend folder:
  - `KnowledgeFlow- Instructor/Backend/firebase.json`
  - `KnowledgeFlow- Learner/Backend/firebase.json`
2. Optional (recommended): use environment variables instead:
  - `FIREBASE_CONFIG_PATH`
  - `FIREBASE_DATABASE_URL`
3. Template files are provided:
  - `KnowledgeFlow- Instructor/Backend/firebase.example.json`
  - `KnowledgeFlow- Learner/Backend/firebase.example.json`

If you accidentally exposed a private key, rotate it immediately in Firebase/GCP IAM.

---

## GitHub Upload Checklist

1. Confirm ignored files are not being tracked:
  - `git status --short`
2. Initialize repository if needed:
  - `git init`
3. Add and commit source code:
  - `git add .`
  - `git commit -m "Initial commit"`
4. Add remote and push:
  - `git remote add origin <your-github-repo-url>`
  - `git branch -M main`
  - `git push -u origin main`

Ignored by default: `node_modules`, frontend `build` outputs, Java `target` outputs, local `.env` files, and `firebase.json` secrets.


