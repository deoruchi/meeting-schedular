# OpenSlot

**OpenSlot** aims to simplify how people discover, book, and manage one-on-one professional sessions.  
The project focuses on creating a seamless experience for users who want to book time with professionals, while giving tutors/consultants a structured way to manage their profiles, availability, and bookings.

The core objective was to design a **secure, scalable, and event-driven booking system** without relying on fragile in-memory state or tightly coupled logic.

---

## ❓ What Problem Does It Solve?

Traditional booking systems often suffer from:

- Complicated login flows for users
- Poor separation between user and admin (tutor) roles
- Tightly coupled APIs that are hard to extend
- Difficulty managing side effects like notifications and updates
- Lack of clarity between authentication, authorization, and business logic

**OpenSlot solves this by:**

- Allowing users to browse and book sessions with minimal friction
- Providing tutors (admins) with clear control over their sessions and profiles
- Using role-based access control to protect sensitive operations
- Leveraging event-driven workflows to handle booking-related actions cleanly

---

## 🛠️ Tech Stack Used

### Backend

- **Motia** – Core backend framework
- **Node.js + TypeScript**
- **Clerk** – Authentication and identity management
- **SQLite** – Local relational database
- **Zod** – Request and data validation
- **Resend** - Email service

---

## 🧠 How Motia Was Used

Motia was used as the **foundation of the backend architecture**, not just as a routing layer.

Key usage includes:

- **API routes** for user registration, booking, fetching data, and admin actions
- **Middleware** for authentication and role-based authorization
- **Steps** to handle lifecycle tasks such as database initialization
- **Flows and events** to coordinate booking logic and side effects

Motia allowed us to clearly separate:

- lifecycle logic (initialization)
- request handling (APIs)
- asynchronous actions (events like email notifications)

---

## 🔁 Workflow Overview

1. A user browses available tutors
2. The user selects a time slot and submits a booking form
3. The backend validates availability and user identity
4. Booking data is persisted to the database
5. Motia emits events related to the booking
6. Background actions (such as notifications) are triggered
7. Tutors (admins) can view, manage, or cancel bookings securely

Each step in the workflow is designed to be **stateless, predictable, and isolated**.

---

## 🔗 How APIs Work Together

- **Authentication APIs** verify users using Clerk-issued JWTs
- **Middleware** ensures only authorized users can access protected routes
- **Data APIs** fetch and mutate booking and profile information
- **Admin APIs** allow tutors to manage sessions and bookings
- **Event emitters** handle side effects such as email notifications

All APIs communicate through well-defined inputs and outputs, with Motia coordinating execution through flows rather than tightly coupled calls.

---

## 📚 Learning Process as a Team

Through this project, our team learned:

- How to design **stateless backends** that scale beyond single-user assumptions
- The importance of separating authentication from authorization
- How event-driven architecture improves maintainability and clarity
- Why idempotent operations are critical in step-based systems like Motia
- How to structure APIs and workflows for real-world use cases, not just demos
- We used LLMs models for understanding the concepts. The LLMs are : Chatpt, Gemini, Claud.

Most importantly, we learned how to think in terms of **systems and workflows**, rather than isolated endpoints.

---

## 🧠 Final Reflection

OpenSlot is not just a booking application—it is an exploration of how modern backend systems can be designed to be secure, modular, and resilient.  
Using Motia helped us focus on **clear workflows, strong boundaries, and long-term maintainability**, which shaped both the product and our growth as a team.
