# Design Decisions

## Decision: In-Memory Data Store vs. Database Integration

**Context:** I needed a way to store application state (products, carts, orders, and discount codes) so the APIs actually work.

**Options Considered:**

- Option A: Wire up a lightweight database like SQLite using Prisma.
- Option B: Use simple in-memory JavaScript Arrays and Maps mapped to TypeScript interfaces.

**Choice:** Option B

**Why:** I was initially tempted to use Prisma and SQLite to show off some database modeling, but the assignment explicitly noted that an in-memory store is fine. I decided to stick to that constraint. It keeps the setup completely frictionless for whoever reviews this code—no need to run migrations, configure Docker, or mess with `.env` files. You can just clone it, run `npm run dev`, and it works immediately.

---

## Decision: Controller/Service Architecture

**Context:** Figuring out how to structure the Express application so it doesn't become a mess of spaghetti code.

**Options Considered:**

- Option A: Dump all the business logic directly inside the Express route handlers.
- Option B: Split the app into Routes, Controllers, and independent Services.

**Choice:** Option B

**Why:** I hate writing unit tests that require mocking Express `req` and `res` objects. By moving the actual business logic (like cart manipulation, total calculations, and coupon checks) into isolated service files, the route handlers just become dumb pipes that pass data. This made writing the Vitest suite way faster and cleaner because I could just test pure JavaScript functions without faking an HTTP server.

---

## Decision: The Admin Discount Trigger

**Context:** The assignment mentions that "Every *n*th order gets a coupon" (which implies automation), but also specifically asks for an Admin API to generate the code when the condition is met (which implies a manual trigger).

**Options Considered:**

- Option A: Auto-generate the code during the checkout flow to make it seamless for the user.
- Option B: strictly build the Admin API to evaluate the condition and generate the code manually.

**Choice:** Option B

**Why:** There was a bit of a contradiction in the requirements here, but in technical assessments, I always prioritize explicit API requirements over assumptions about UX. I chose to build the requested `POST /admin/generate-discount` endpoint. In a real-world production app, I would probably have the checkout flow trigger an event that pings the admin system, or just automate the reward entirely, but I wanted to make sure I checked the required box here.

---

## Decision: Handling Duplicate Coupon Generation (Idempotency)

**Context:** I realized pretty quickly that if we hit exactly 5 orders (assuming N=5), a naive math check (`totalOrders % 5 === 0`) would let an admin spam the generation endpoint and create infinite coupons for a single milestone.

**Options Considered:**

- Option A: Add a `rewardClaimed` boolean to the `Order` models, modifying past orders once a code is generated.
- Option B: Calculate the milestones mathematically based on aggregate counts.

**Choice:** Option B

**Why:** Going back and mutating historical financial records (orders) just to track a promotional state felt like a bad practice. Instead, my `discount.service.ts` calculates how many milestones we've actually hit (`Math.floor(totalOrders / 5)`) and compares it against the total number of discount codes currently in the system. If they match, the system blocks the request. It's a clean, stateless way to ensure exactly one code is generated per milestone.

---

## Decision: Zero-Trust Checkout Validation

**Context:** Handling the payload for the `POST /checkout` endpoint and calculating the final order total.

**Options Considered:**

- Option A: Accept the cart subtotal and product prices directly from the frontend request to save processing time.
- Option B: Accept only Product IDs, Quantities, and the Discount String, forcing the backend to recalculate everything.

**Choice:** Option B

**Why:** Standard e-commerce rule: never trust the client. I designed the checkout API so that the backend completely ignores any pricing the frontend might try to send (which prevents malicious users from changing an item's price to $0.00 in the network tab). The server pulls the real prices from the in-memory product store, recalculates the math, and validates the coupon state before finalizing the order.
