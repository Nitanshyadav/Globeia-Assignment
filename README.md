# PaperTrail order tracker

## Run (Node 20.19+)

```bash
npm install     # creates the database and loads the sample data
npm test
npm run dev
```

Pages: `/orders`, `/today`, `/status` on http://localhost:3000.
"Today" is fixed at 2027-01-11. Change `TODAY` in `src/lib/dates.ts`.

## Choices where rules or data were unclear

- Holds do not pause the due date.
- Weekend orders start counting on Monday.
- Emails are trimmed and lowercased.
- PT-1009 has no hold reason. It shows "Reason missing". New holds need one.
- PT-1007 and PT-1008 are flagged as possible duplicates, not merged.
- `neededBy` affects Today's 10, but not the Late or At risk labels.
- Customers never see hold reasons, staff names or history.
- History uses the fixed date with the real UTC time.

## Part 2: Today's 10

It skips delivered and held orders. Each order's target is the earlier of
our due date and the customer's needed-by date. First come orders targeted
today or within 2 working days, because work now may still save them.
Next come missed targets, oldest first, then everything else.

It picks badly when 10 or more orders are urgent: a very late customer is
never picked and keeps waiting. It also ignores stage, so it may choose an
order that cannot possibly finish in time.

Before building more I would ask: What can your team move forward in a day,
and which stages are waiting on someone else? Is a missed order worse than
one about to be missed?

## New tool: Prisma

How I learned it: [your words]
What confused me: [your words]

## How I used AI

I used Claude for the plan, most of the code, the tests, this README draft
and debugging.
What I checked: [only what you really checked]
What it got wrong: it gave an install command without a Vitest version,
which failed with a dependency conflict. I pinned Vitest 3.

## Unfinished and next steps

- No login: staff pages and the API are open.
- No limit on customer lookup attempts.
- No automated tests for the API route itself.
- On-hold orders are listed separately and are not ranked.

Time spent: [hours]
