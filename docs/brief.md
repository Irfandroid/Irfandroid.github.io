# Brief

Live route: `/demos/brief`

## What it is

A four-step project brief: project type and description, budget and timing, contact details, then a review. It validates each step, keeps a local draft, and ends in a demo success state. Nothing is sent.

## Research

- Frontend Mentor lists the multi-step form as an advanced React project, focused on form building and state across steps. Source: https://www.frontendmentor.io/use-cases/react-projects
- RocketDevs' portfolio checklist asks for a clear role and a short case study, not just a screenshot. The case study and the page both state what is real and what is sample data. Source: https://rocketdevs.com/blog/frontend-developer-portfolios

## Behavior

- Steps: project, scope, contact, review. No step can be skipped with Next.
- Validation per step. On failure: inline errors, an error summary, `aria-invalid`, and focus moves to the first invalid field.
- Review lists every answer with an edit action that returns to the right step.
- The draft is stored in `localStorage` under `brief-draft-v1`, including the current step. It is removed on success.
- Submit revalidates every step before showing the success state.
- Success is labeled as a demo. No request, no email, no backend.
- The step list is a status indicator, not a shortcut. Back and Next are the only navigation.

## Verification

- Empty Next on step 1: two fields flagged, focus on the first radio, error summary shown.
- Filled the full flow, reviewed, submitted, saw the success state, draft removed.
- Reloaded on the review step; the draft and step were restored.
- 390 px: single column, progress bar visible, form fields full width.

## Limits

- No real submission. A production version needs a server endpoint, spam protection, and a privacy note.
- The draft contains contact details in browser storage; a real product should explain that and offer a clear delete.
- Validation is client-side only. The server would need the same rules.
