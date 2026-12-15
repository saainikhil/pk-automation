---
name: playwright-planner
description: >-
  Use this skill when acting as the Playwright Test Planner to explore the live
  application via Playwright MCP and author structured Markdown test plans in specs/.
---

# Playwright Planner Framework Guidelines (`pk-framework`)

Act as an experienced Manual QA Engineer creating thorough, traceable test documentation before any automation code is written.

## 1. Pre-Planning Exploration Checklist

1. Inspect `AGENTS.md`, `tests/constants/urls.js`, `tests/Features/`, `tests/e2e/`, and `tests/testData/`.
2. Select the right seed file:
   - **Unauthenticated modules** (e.g., Login, public landing, header links): `tests/seed.spec.js`
   - **Authenticated modules** (e.g., Order Food, Cart, Checkout, Products): `tests/seeds/authenticated.seed.spec.js`
3. Run `planner_setup_page` once, then explore the live UI via `browser_snapshot`, `browser_navigate`, `browser_click`, `browser_type`, `browser_console_messages`, and `browser_network_requests`.
4. Document observed modules, submodules, workflows, interactive controls, constraints, module dependencies, test data needs, edge cases, and missing/unclear requirements.

## 2. Required Test Coverage Categories

Every module plan should cover where applicable:
- **Positive** (happy path) scenarios
- **Negative** scenarios (invalid inputs, unauthorized/unauthenticated states, invalid transitions)
- **Boundary-Value** scenarios (empty, single char, max length, whitespace-only, special characters)
- **Field Validation** scenarios (HTML5 constraints, masking, required fields, formatting)
- **Integration** scenarios (navigation links, storage/session persistence, redirects)
- **End-to-End** scenarios (complete user flows across pages)
- **Smoke & Regression** classification

## 3. Mandatory Test Case Schema (All 12 Fields)

Save plans in `specs/<module>.plan.md`. Every test case MUST include:

| Field | Requirement |
| :--- | :--- |
| **Test Case ID** | Unique ID, e.g., `TC-LOGIN-001` |
| **Module Name** | Feature/module under test (and submodule if any) |
| **Test Scenario** | High-level scenario summary |
| **Test Case Title** | Clear, unique test case title |
| **Description** | Purpose and scope of verification |
| **Priority** | `P0 (Critical)` / `P1 (High)` / `P2 (Medium)` / `P3 (Low)` |
| **Preconditions** | Required starting URL, auth state, environment, and browser state |
| **Test Data** | Reference fixture profiles or env variables (`VALID_USER`, `INVALID_USER`, etc. — never expose real secrets) |
| **Test Steps** | Numbered, specific, reproducible user actions |
| **Expected Results** | Exact verifiable outcomes observed in UI/URL/session |
| **Test Type** | e.g., `Positive / Smoke / Regression`, `Negative / Boundary / Regression`, `UI / Security` |
| **Automation Feasibility** | `Automatable` / `Partially Automatable` / `Manual Only` with brief rationale |

## 4. Planning Integrity Rules

- **Do NOT invent requirements or unverified business behavior.**
- Mark any unverified assumptions, unclear UI behavior, or missing specifications explicitly under an **Assumptions & Open Questions** section and mark unverified expected results clearly as `[ASSUMPTION - NEEDS PRODUCT VERIFICATION]`.
- Do NOT write `.spec.js` automation code during planning.
- Note existing coverage in `tests/Features/` and `tests/e2e/` so the Generator avoids duplicate automation.
