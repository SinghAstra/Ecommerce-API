# E-Commerce API

A lightweight, robust backend API for an e-commerce storefront featuring a cart system, secure checkout, and a milestone-based discount engine.

Built with **Node.js, Express, and TypeScript**. Data is persisted in-memory per the project requirements.

## 🚀 Quick Start

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Run the Server (Development)

Starts the server on `http://localhost:3000` with hot-reloading via `tsx`.
\`\`\`bash
npm run dev
\`\`\`

### 3. Run the Test Suite

Executes the Vitest unit tests covering the core business logic, cart math, and discount generation idempotency.
\`\`\`bash
npm test
\`\`\`

## 🛠️ API Reference & Testing Flow

The application uses a stateless session identifier for carts rather than requiring a full authentication flow.

**Important:** For all `/cart` and `/checkout` endpoints, you must include the following header to identify the user's session:
`x-cart-id: any-string-value-here`

### Customer Flow

1. **Get Products**
   - `GET /products`
   - Returns the seeded product catalog.
2. **View Cart**
   - `GET /cart`
   - Headers: `x-cart-id: session-123`
3. **Add Item to Cart**
   - `POST /cart/items`
   - Headers: `x-cart-id: session-123`
   - Body: `{"productId": "p1", "quantity": 2}`
4. **Checkout**
   - `POST /checkout`
   - Headers: `x-cart-id: session-123`
   - Body (Optional): `{"discountCode": "REWARD_XXXXX"}`

### Admin Flow (Nth Order Logic)

_The system requires exactly 5 orders to generate a discount code. Place 5 orders using the Customer Flow above before hitting the generate endpoint._

1. **Generate Milestone Discount**
   - `POST /admin/generate-discount`
   - Generates exactly one 10% off code per 5 orders.
2. **View Store Statistics**
   - `GET /admin/stats`
   - Returns total revenue, items sold, and discount data.

## 🧠 Design Decisions

Please see `DECISIONS.md` for a detailed breakdown of architectural choices, including the service-layer pattern and idempotency handling.
