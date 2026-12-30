# PaperTrail order tracker

## How to run (Node 20.19 or newer)

```bash
npm install     # also creates the database and adds the sample orders
npm test
npm run dev
```

Open http://localhost:3000 and log in with the demo staff password `papertrail123`
to use `/orders` and `/today`. Customers can use `/status` without logging in.

The app treats 11 January 2027 as today, as the assignment asks. To change it, edit `TODAY` in `src/lib/dates.ts`.

## Decisions I made where things were unclear

- Putting an order on hold doesn't stop the clock, so it can still become late.
- For orders received on a weekend, I start counting from Monday.
- I remove extra spaces from emails and make them lowercase.
- PT-1009 was on hold without a reason, so I show "Reason missing". For new holds, a reason is compulsory.
- PT-1007 and PT-1008 look the same. I didn't merge them, I only marked them as possible duplicates.
- The "needed by" date changes the order in Today's 10, but not the Late or At risk labels.
- Customers can't see hold reasons, staff names or history.
- History entries use the fixed date with the actual time in UTC.

## Part 2: Today's 10

I leave out delivered and on-hold orders. For the rest, I take whichever is earlier: our due date or the date the customer needs the document.

Orders targeted for today or the next 2 working days come first, because we may still finish them in time. After that come the ones already missed, oldest first, and then everything else.

Where it can go wrong: if 10 or more orders are urgent, a customer who is already very late never gets picked. It also doesn't look at the stage, so it may pick an order that can't be finished in time anyway.

Before building more, I would ask her:

- What can your team actually move forward in one day?
- Which stages depend on someone outside the team?
- Which is worse, an order already missed or one about to be missed?

## New tool I used: Prisma

How I learned it: I hadn't used Prisma before. I learned it by building this
project with Claude's help: I added the schema and seed code, ran the Prisma
commands, checked the data in Prisma Studio and fixed the errors I got.

What confused me: running `npx prisma` downloaded version 8 because my first
install had failed, and it did not accept the command. I installed version 6.

## How I used AI

What I checked: I ran the tests, checked that 12 orders loaded in Prisma Studio,
ran the app from a fresh clone, and tried the pages in the browser.

## What's not finished

- Login is one shared password, not individual accounts
- There is no limit on how many times someone can try the customer status page.
- The API route has no automated tests.
- On-hold orders are listed separately but not ranked.
- Not hosted, because it uses a local SQLite file.

Next I would add individual staff accounts and tests for the API route.

Time spent: 7 hours
