# metsanilo-playwright

API and browser tests for the Metsänilo shop. Each run builds the shop the way production does, starts it on a new SQLite database, signs in one person per role, and runs the tests side by side.

## Run it

You need Node.js 24, Git and Google Chrome.

```bash
npm ci
npm run shop:prepare   # download and build the shop: once, and after the shop changed
npm test
```

| Command                                           | What it does                     |
| ------------------------------------------------- | -------------------------------- |
| `npm run test:api`                                | API tests only                   |
| `npm run test:ui`                                 | Browser tests only               |
| `npm test -- --grep @money`                       | Tests with one tag               |
| `npm run report`                                  | Open the report of the last run  |
| `npm run check`                                   | Types, lint and format           |
| `npm run shop:prepare -- <branch, tag or commit>` | Test another version of the shop |

To test your own checkout of the shop, set `METSANILO_PLATFORM_DIR` for both `shop:prepare` and `test`. It must have its packages installed and no `.env` files, because those could connect the tests to a real shop.

## Folders

| Folder                  | What belongs there                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `tests/api`, `tests/ui` | The tests, by area of the shop                                                                   |
| `tests/setup`           | Creates the people and signs them in, once per run                                               |
| `api`                   | One client per area of the API, and the shape of its answers                                     |
| `pages`, `components`   | Page objects, and the parts a page is made of                                                    |
| `data`                  | People and orders for the tests                                                                  |
| `fixtures`              | What a test can ask for: `managerApi`, `staffApi`, `guestApi`, `orderBuilder`, `orderDetailPage` |
| `helpers`               | Checks that many tests share                                                                     |
| `environment`           | Downloads, builds and starts the shop                                                            |

## Rules

- **Test a rule at the lowest level that can prove it.** Money rules are API tests. A browser test proves only what the screen adds.
- **Every test makes its own data.** `orderBuilder` gives each order its own product and day, so the tests can run in any order.
- **A refusal has two parts:** the right error (`expectApiError`) and nothing changed (`expectMoneyUnchanged`).
- **No second try.** A test that fails sometimes is a problem to fix.
- **Prove a new test.** Break the rule in a copy of the shop and see the test fail.
- **Find elements by role and label,** as a person using a screen reader would.

## What is covered

| Area         | Rules                                                                                                                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Payments     | Full and part payments, too much, sent twice, two people at once, missing delivery fee, cancelled order, wrong input, rights |
| Refunds      | Part and full, too much, sent twice, two at once, open order, reason, cancelled order, rights                                |
| Delivery fee | New total, free delivery, old copy of the order, pickup, wrong input, rights after a payment or after the order left         |
| Handover     | Paid or unpaid in one step, all or nothing, sent several times                                                               |
| Order page   | Take a payment in the browser                                                                                                |
