# MIT WPU Impulse Snack Survey

## Current State
New project — no existing application.

## Requested Changes (Diff)

### Add
- Multi-section survey form replicating the exact questionnaire from MIT World Peace University, Pune
- Section intro page with title, description, and confidentiality note
- Section A: Screening & Demographic Information (A1–A7)
- Section B: Likert scale statements across 7 sub-categories (IBT, DOP, PQF, AC, PE, MES, YPC optional, PRF)
- Section C: Recent Impulse Purchase Experience (C1–C6)
- Section D: Product Category Preferences (D1–D10, 1–5 scale)
- Thank you page on submission
- Store all responses in backend
- Admin can view all responses

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Backend: store survey responses with all fields; query all responses for admin view
2. Frontend: multi-step form with 4 sections + intro + thank-you pages
3. Section A: text inputs for name/contact, radio/checkbox fields for A1–A7 including app usage frequency grid
4. Section B: Likert 1–5 grid for all statement groups; YPC marked optional
5. Section C: text/number/radio inputs for C1–C6
6. Section D: 1–5 rating grid for 10 product categories
7. Progress indicator showing current section
8. Submit stores response to backend canister
