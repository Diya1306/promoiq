# PromoIQ – AI-Powered Coupon & Promotion Management Platform

Right Discount + Right Customer + Right Time = Smarter Promotions

## Live Demo
🔗 [https://promoiq-ten.vercel.app/](https://promoiq-ten.vercel.app/)

## Tech Stack
- Backend: Java, Spring Boot, PostgreSQL, Redis
- AI: Python, FastAPI, scikit-learn
- Frontend: React (Vite)

---

## Problem Statement

Online stores run many discounts, and most of them are managed badly:

- **Discounts are hard-coded.** Every new offer or change needs a developer.
- **Mistakes are costly.** If a 10% discount is changed to 50% by accident, there is no easy way to see what changed or go back.
- **Offers clash.** A cart can qualify for several offers at once, and without clear rules the final price is unpredictable.
- **Limits break under load.** When many customers use a limited coupon at the same moment, it can be redeemed more times than allowed.
- **Abandoned checkouts waste coupons.** A customer applies a coupon, never pays, and the use is lost.
- **Discounts are wasted.** The same offer goes to everyone, including customers who would have bought anyway.

## Solution

PromoIQ is a standalone service that sits behind an online store. Marketers create offers from a dashboard with no coding. The engine stores rules as versioned JSON, applies them in a fixed and predictable order, protects coupon limits under heavy traffic, and uses uplift analysis to target the customers who are actually persuaded by a discount.

---

## Features

### 1. Smart Offer Creation
Marketers create different types of discounts without coding, with optional coupon codes.

- **Benefit types:** percentage discount (20% off), fixed discount (₹100 off), Buy X Get Y (Buy 1 Get 1 Free), free shipping
- **Conditions:** minimum cart value, product category, user type, validity period
- **Coupon codes:** total usage limit, per-user limit, bulk code creation

**Example:** 20% off on electronics when shopping above ₹2,000, with code `TECH20`.

### 2. JSON Rules Engine with Versioning
All discount conditions and benefits are stored as JSON instead of being fixed in the code. Every change is saved as a new version, and old versions can be restored.

- Edits never overwrite old versions
- Restoring creates a new latest version, so history stays complete
- Each redemption records the version that was used

**Example:** a marketer accidentally changes a 10% discount to 50%, then restores the previous 10% version.

### 3. Priority and Stacking Rules
When a cart qualifies for several offers, these rules decide the order and whether the offers can combine.

- **Priority:** the lowest number is applied first
- **Stacking modes:** stackable (can combine), exclusive (applies alone), group (only the best offer in the group applies)
- Every decision is recorded, so each offer's applied or skipped status and reason can be shown

**Example:** on a ₹2,000 cart, 10% off first and then ₹200 off gives ₹1,600. The reverse order gives ₹1,620. Priority fixes the order, so the price is always the same.

### 4. Safe Redemption Under Concurrency
A limited coupon is never used more times than allowed, even when many requests arrive at once.

- Atomic database update for the usage counters
- Optimistic locking with a row version

**Example:** with a limit of 100 and 500 parallel requests, exactly 100 succeed.

### 5. Reserve, Confirm, Release Flow
Coupon uses are held during checkout, so abandoned carts don't waste them.

- **Reserved:** checkout started, and one use is held
- **Confirmed:** payment succeeded, and the use is permanent
- **Released:** payment failed, the customer cancelled, or the reservation expired
- A scheduled job releases expired reservations, and repeated requests are safe through `order_ref`

**Example:** a customer reserves a coupon but never pays, so after 10 minutes the use returns to the pool.

### 6. AI Uplift Model: Target the Right Customers
The model predicts which customers will buy because of a discount, so offers go only to those who need them.

- **Persuadable:** buys only with a discount, so target them
- **Sure thing:** buys anyway, so no discount is needed
- **Lost cause:** doesn't buy either way, so skip them
- **Sleeping dog:** the discount makes them less likely to buy, so avoid them

**Example:** Customer A will buy a laptop even without a discount, so no discount is needed. Customer B will buy only after a 10% discount, so PromoIQ targets Customer B.

> The data used for the model is simulated, since a real uplift model needs data from a live randomized experiment.

---

## Database Design

PostgreSQL, with schema changes managed by Flyway migrations (`flyway_schema_history`).

### Catalog and cart

| Table | Purpose | Columns |
|---|---|---|
| `users` | Customers and accounts | id, email, user_type, created_at |
| `category` | Product categories, with parent-child nesting | id, parent_id, name |
| `product` | Products for sale | id, category_id, name, price |
| `cart` | A customer's shopping cart | id, user_id, status, subtotal |
| `cart_item` | Items inside a cart | id, cart_id, product_id, category_id, quantity, unit_price |

### Offers and rules

| Table | Purpose | Columns |
|---|---|---|
| `offer` | Current state of each offer | id, name, priority, stacking_mode, group_id, benefit_type, current_version_id, status, valid_from, valid_to, row_version |
| `offer_rule_version` | Full version history of each offer's rules | id, offer_id, version_no, rule_json, benefit_json, created_by, created_at |
| `offer_group` | Groups of offers where one is chosen | id, name, selection_rule |
| `coupon` | Coupon codes and usage counters | id, offer_id, code, total_limit, per_user_limit, used_count, reserved_count, row_version |

### Redemption and evaluation

| Table | Purpose | Columns |
|---|---|---|
| `coupon_redemption` | Each coupon use and its state | id, coupon_id, offer_version_id, user_id, order_ref, status, expires_at, confirmed_at, released_at, created_at |
| `evaluation_run` | One pricing calculation for a cart | id, cart_id, strategy_used, total_discount, shipping_discount, created_at |
| `offer_evaluation` | Decision for each offer in a run | id, run_id, offer_id, sequence_no, applied, skip_reason, discount_amount |

### Orders

| Table | Purpose | Columns |
|---|---|---|
| `orders` | Completed orders with the price breakdown | id, user_id, cart_id, redemption_id, subtotal, discount_total, shipping_fee, grand_total, created_at |
| `order_item` | Items in an order, with their share of the discount | id, order_id, product_id, category_id, quantity, discount_share |

### Relationships
- A `category` can have a parent category, and a `product` belongs to a category.
- A `cart` belongs to a user and has many `cart_item` rows.
- An `offer` has many `offer_rule_version` rows, and `current_version_id` points to the active one.
- An `offer` can belong to an `offer_group`.
- An `offer` has many `coupon` rows, and a `coupon` has many `coupon_redemption` rows.
- A `coupon_redemption` records the exact `offer_rule_version` used.
- An `evaluation_run` belongs to a cart and has many `offer_evaluation` rows, one per offer considered.
- An `orders` row links the user, the cart and the redemption, and has many `order_item` rows.

---

## System Overview

```
React (Vite) Dashboard → Spring Boot REST API → PostgreSQL / Redis
                                │
                                └→ Uplift Service (FastAPI, scikit-learn)
```


## Setup

```bash
# Backend
cd backend
./mvnw spring-boot:run

# Frontend
cd frontend
npm install
npm run dev

# AI service
cd ai-service
pip install -r requirements.txt
uvicorn main:app --reload
```

Create a PostgreSQL database named `promoiq` and set the credentials in `backend/src/main/resources/application.properties`. Flyway creates the tables automatically when the backend starts.

## Team
- Krisha Modi
- Diya Lad