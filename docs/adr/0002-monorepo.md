# ADR-0002: Monorepo with npm workspaces

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The project consists of three parts: an API (`apps/api`), a web app (`apps/web`) and shared code (`packages/shared`).

The frontend and the backend need to use the same types for the data, for example `Album` and `Review`. If the types are defined in two places, they can drift apart without anyone noticing.

The project has one developer.

## Decision

All code lives in one repository (a monorepo). Each part is its own package, connected with npm workspaces. Shared types live in `@musicspace/shared` and are imported by both the API and the web app.

## Alternatives considered

**Polyrepo**: one repository for the frontend and one for the backend.

This is the setup I have used in school, and it has a real advantage: the frontend and the backend are fully separated, with their own history, CI and deployment.

It was rejected because the separation hides the dependency between the parts instead of removing it. If the API renames a field, the frontend still breaks, but the error shows up at runtime instead of as a type error in the editor. Sharing types would mean copying them between repositories or publishing them as a separate npm package, and a feature that touches both the API and the UI would need two coordinated pull requests.

## Consequences

**Positive**

- A feature that touches both the frontend and the backend is built in one place and reviewed in one pull request.
- Shared types catch mismatches between the API and the web app at compile time.
- CI checks the whole project on every change, so a change in the backend that breaks the frontend is caught before it is merged.

**Negative**

- CI also runs the backend checks when only the frontend has changed, which is slower and does unnecessary work. At this project's size the cost is small. If CI becomes slow, it can be configured to run only the checks for the parts that changed.
- npm workspaces add some setup and are a new tool for me to learn.
