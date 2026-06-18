# TechShop — Higher-Order Methods Mini Project

A beginner-friendly walkthrough of JavaScript's five most-used higher-order array methods — `find`, `filter`, `map`, `reduce`, and `forEach` — built around a real online-store checkout.

> © Prashant Bhattarai — All Rights Reserved

---

## What you'll learn

By the end you'll understand **what each method returns**, **whether it changes the original array**, and **when to reach for it** in real code — by reading one program where all five work together.

| Method | Returns | Job in this project |
|--------|---------|---------------------|
| `filter`  | A new, shorter array | Show only in-stock products |
| `find`    | One item (or `undefined`) | Look up a product by its id |
| `map`     | A new array, same length | Build detailed cart line items |
| `reduce`  | A single value | Add up the grand total |
| `forEach` | `undefined` (does an action) | Print each receipt line |

None of these methods change the original array — they read from it and produce a result.

---

## The data

Every program starts with data. Here we have the shop's **catalog** (its product database) and the customer's **cart**.

```js
const catalog = [
  { id: 101, name: "Wireless Mouse",      price: 1200, stock: 8  },
  { id: 102, name: "Mechanical Keyboard", price: 4500, stock: 0  },  // sold out
  { id: 103, name: "USB-C Cable",         price: 600,  stock: 25 },
  { id: 104, name: "Laptop Stand",        price: 2200, stock: 4  },
  { id: 105, name: "1080p Webcam",        price: 3800, stock: 0  },  // sold out
  { id: 106, name: "Headphones",          price: 5500, stock: 12 },
];

const cart = [
  { productId: 101, qty: 2 },
  { productId: 103, qty: 3 },
  { productId: 106, qty: 1 },
  { productId: 102, qty: 1 },  // keyboard is sold out — we'll catch this
];
```

**Line by line:**
- `catalog` is an **array of objects**. Each object is one product with an `id`, `name`, `price`, and `stock` (how many are left).
- Two products have `stock: 0` — they're sold out. We left them in on purpose so our code has to *handle* that case.
- `cart` only stores a `productId` and a `qty` (quantity), **not** the full product. This is realistic: a cart just remembers *what* you picked and *how many*. We'll fetch the full details later with `find`.

---

## Step 1 — `filter` + `forEach`: show in-stock products

```js
const inStock = catalog.filter(product => product.stock > 0);

console.log("🛒 Available products:");
inStock.forEach(product => {
  console.log(`   • ${product.name} — Rs.${product.price} (${product.stock} in stock)`);
});
```

**What each line does:**
- `catalog.filter(...)` walks through every product and keeps only the ones where the test is `true`.
- `product => product.stock > 0` is the test: "is the stock more than zero?" Sold-out items (stock `0`) fail this test and get dropped.
- The result, `inStock`, is a **brand-new array** — `catalog` is untouched.
- `inStock.forEach(...)` then visits each surviving product and **does an action**: prints a line. `forEach` doesn't build anything; it just performs the side effect (here, logging).

> **Rule of thumb:** use `filter` when you want *fewer items*, and `forEach` when you just want to *do something* for each item.

---

## Step 2 — `map` + `find`: build line items

```js
const lineItems = cart.map(item => {
  const product = catalog.find(p => p.id === item.productId);
  return {
    name:       product.name,
    price:      product.price,
    qty:        item.qty,
    subtotal:   product.price * item.qty,
    canFulfill: product.stock >= item.qty,
  };
});
```

**What each line does:**
- `cart.map(...)` transforms **each cart entry** into a richer object. Because it's `map`, the result is a new array with the **same number of items** as `cart`.
- Inside, `catalog.find(p => p.id === item.productId)` searches the catalog and returns the **first** product whose `id` matches. This is how we turn a bare `productId` into the full product (name, price, stock).
- We then `return` a new object holding everything the receipt needs:
  - `subtotal: product.price * item.qty` — price times quantity.
  - `canFulfill: product.stock >= item.qty` — `true` only if there's enough stock to cover the order.

> **Why `find` and not `filter` here?** We want *one* matching product, not a list. `find` stops at the first match and returns the item itself; `filter` would return an array we'd have to dig into.

---

## Step 3 — `filter`: separate what we can ship

```js
const fulfillable = lineItems.filter(item => item.canFulfill);
const outOfStock  = lineItems.filter(item => !item.canFulfill);
```

**What each line does:**
- The first `filter` keeps items where `canFulfill` is `true` — the orders we can actually ship.
- The second uses `!item.canFulfill` (the `!` means "not") to keep the **opposite** group — the ones we can't fulfill.
- Same method, two opposite tests — a common, tidy pattern for splitting data into two buckets.

---

## Step 4 — `reduce`: total the bill

```js
const grandTotal = fulfillable.reduce((total, item) => total + item.subtotal, 0);
```

**What each line does:**
- `reduce` collapses a whole array into **one value** — here, a number.
- `(total, item) => total + item.subtotal` runs once per item. `total` is the running sum that carries over; `item.subtotal` is the current line's amount.
- The `0` at the end is the **starting value** of `total`. Without it, `total` would begin as the first item (an object), and adding a number to an object would break the math.

**Step by step** (subtotals `2400`, `1800`, `5500`):

```
start:  total = 0
item 1: 0 + 2400 = 2400
item 2: 2400 + 1800 = 4200
item 3: 4200 + 5500 = 9700  ✅
```

---

## Step 5 — `forEach`: print the receipt

```js
console.log("\n========= 🧾 TECHSHOP RECEIPT =========");
fulfillable.forEach(item => {
  console.log(`${item.name} x${item.qty}  ......  Rs.${item.subtotal}`);
});
console.log("---------------------------------------");
console.log(`TOTAL: Rs.${grandTotal}`);

if (outOfStock.length > 0) {
  console.log("\n⚠️  Removed (out of stock):");
  outOfStock.forEach(item => console.log(`   - ${item.name}`));
}
```

**What each line does:**
- The first `forEach` prints one receipt line per fulfillable item — again, **action only**, no new array.
- We print the divider and the `grandTotal` we computed in Step 4.
- `if (outOfStock.length > 0)` checks whether the "can't ship" bucket has anything in it. Only then do we warn the customer, and a second `forEach` lists each removed item.

---

## How to run

```bash
node techshop_order_system.js
```

Or paste the file into your browser's developer console (F12 → Console).

### Expected output

```
🛒 Available products:
   • Wireless Mouse — Rs.1200 (8 in stock)
   • USB-C Cable — Rs.600 (25 in stock)
   • Laptop Stand — Rs.2200 (4 in stock)
   • Headphones — Rs.5500 (12 in stock)

========= 🧾 TECHSHOP RECEIPT =========
Wireless Mouse x2  ......  Rs.2400
USB-C Cable x3  ......  Rs.1800
Headphones x1  ......  Rs.5500
---------------------------------------
TOTAL: Rs.9700

⚠️  Removed (out of stock):
   - Mechanical Keyboard
```

---

## Try it yourself

1. Add a new product to the `catalog` and order it in the `cart`.
2. Set a product's `stock` below the quantity you ordered — watch it move to the "out of stock" list.
3. Use `reduce` to count **how many total units** the customer ordered (hint: add up `item.qty` instead of `item.subtotal`).
4. Use `filter` to show only products under Rs.2000.

---

*An interactive, styled version of this project is in `techshop_store.html` — open it in any browser.*

> © Prashant Bhattarai — All Rights Reserved
# online-shopping-cart-
