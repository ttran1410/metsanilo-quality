# Metsänilo quality

Tests for [metsanilo-platform](https://github.com/ttran1410/metsanilo-platform), an online shop for seasonal berries in Finland. The shop keeps its own unit tests and its most important integration tests. This repository tests the finished shop from the outside, like a customer or a member of staff.

| Folder | Tests | Status |
|---|---|---|
| [`metsanilo-playwright`](metsanilo-playwright/README.md) | API and browser tests with Playwright and TypeScript | First money tests |

Other tools, for example for security and performance, get their own folder next to it.

All test data is invented. Every run uses a new shop with an empty database on the same computer. The tests never touch the real shop.
