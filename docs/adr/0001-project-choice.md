# ADR-0001: Project choice

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

I am a full-stack JavaScript/TypeScript student, 1.5 years into my education, and I want to work as a software developer at a product company or in the public sector. I will start applying for jobs in about 5–6 months.

I need a portfolio project that shows engineering skills (testing, data modeling, CI, deployment, documented decisions), not just that I can build features.

Constraints:

- **Time:** 4–6 hours per week, which gives roughly 110 hours in total before job applications start.
- **Skills I have:** TypeScript, React + Vite, Node.js, Express, MongoDB/Mongoose, Git with pull requests and code reviews.
- **Skills I lack:** SQL and relational databases, Docker.
- **Motivation:** I love music: I listen to it and sing at home. With limited time spread over many months, I need a domain I care about to keep going.

## Decision

I will build **MusicSpace**: a web app where users log albums they have listened to, rate them and write short reviews. Album data is fetched from the open MusicBrainz API.

The MVP covers only a user's own log. Social features (following friends, top lists) come after the MVP, and only if time allows.

## Alternatives considered

| Alternative | Why it was rejected |
|---|---|
| **Booking system for a housing cooperative (BRF)** | Technically strong because preventing double bookings is a real problem. But I have no personal connection to the domain, so motivation would likely drop. |
| **Cinema ticket booking** | Good data model and concurrency problem, but it is a very common school project, I have no access to real users, and the scope easily explodes (payments, discounts, tickets). |
| **Rehearsal room booking for bands** | A music domain, but I am a listener, not a band musician. I would be building for users whose everyday life I don't know. |
| **Karaoke queue for parties** | Fun and original, but it requires real-time updates (a new technology for me) and has a thinner SQL part, which is my biggest learning goal. |

## Consequences

**Positive**

- I am a real user of the product, which helps both motivation and product decisions.
- The data (users, albums, artists, ratings, reviews) is clearly relational, which gives me a natural reason to learn SQL properly.
- Integrating MusicBrainz, which has a strict rate limit of about one request per second, forces me to deal with a real external dependency through caching, error handling and stale data.
- The domain relates directly to the music industry, which I want to work in.

**Negative / risks**

- Similar products already exist. The project has to stand out through engineering quality, not through unique features.
- MusicBrainz is outside my control. It can be slow, unavailable or return incomplete data, and the app has to handle that.
- There is no concurrency problem as clear as in a booking system, so the main technical challenges are data modeling and the external integration.
- Social features can easily grow the scope. They are explicitly out of the MVP.
- Being my own main user creates bias. I should let a few friends try the app before calling a feature done.
