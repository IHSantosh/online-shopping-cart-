# 📘 JavaScript: Arrays, Objects & Classes
### A Complete Reference Guide with Mental Models & Real-World Applications
> © Prashant Bhattarai — All Rights Reserved

---

## 📚 Table of Contents

1. [Arrays in JavaScript](#1-arrays-in-javascript)
2. [Array Manipulation Methods](#2-array-manipulation-methods)
3. [Iterating Arrays](#3-iterating-arrays)
4. [Array Higher-Order Methods](#4-array-higher-order-methods)
5. [2D Arrays (Nested Arrays)](#5-2d-arrays-nested-arrays)
6. [Classes & Objects](#6-classes--objects)
7. [Function Constructors](#7-function-constructors)
8. [Ad Hoc Objects (Object Literals)](#8-ad-hoc-objects-object-literals)
9. [Accessing Object Properties](#9-accessing-object-properties)
10. [Array of Objects](#10-array-of-objects)
11. [Nested Array of Objects](#11-nested-array-of-objects)
12. [String Manipulation](#12-string-manipulation)
13. [Quick Reference Cheatsheet](#13-quick-reference-cheatsheet)

---

## 1. Arrays in JavaScript

### 🧠 Mental Model
Think of an array like a **numbered shelf** in a library. Each slot has a position number (index) starting from 0, and you can put anything on each shelf — a book, a box, even another shelf.

```
Index:   [0]       [1]        [2]
       "apple"  "banana"   "cherry"
```

### 📖 Explanation
- An array stores **multiple values in a single variable**
- Arrays are **zero-indexed** — the first element is at index `0`
- Arrays are **mutable** — you can add, remove, or change elements
- Use `array.length` to find how many items are inside

### 💻 Code Examples

```javascript
// Creating arrays
const myArray = [];                              // empty array
const fruits = ["apple", "banana", "cherry"];   // array with values

// Accessing elements
console.log(fruits[0]);   // "apple"
console.log(fruits[2]);   // "cherry"

// Array length
console.log(fruits.length);   // 3

// Changing an element
fruits[1] = "mango";
console.log(fruits);   // ["apple", "mango", "cherry"]
```

### 🌍 Real-World Application
> **Shopping cart** — An e-commerce site stores all items you've added to your cart in an array. When you view your cart, it loops through the array to display each product.

---

## 2. Array Manipulation Methods

### 🧠 Mental Model
Think of these as **tools** for working with your shelf:
- `push` = place a new item at the **end** of the shelf
- `pop` = take the **last item** off the shelf
- `unshift` = slide a new item in at the **front**
- `shift` = remove the item from the **front**
- `splice` = reach in and **swap/remove** items from the middle
- `slice` = take a **photocopy** of part of the shelf (original stays)

### 💻 Code Examples

```javascript
const fruits = ["apple", "banana", "cherry"];

// push() — add to end
fruits.push("orange");
console.log(fruits);   // ["apple", "banana", "cherry", "orange"]

// pop() — remove last element
fruits.pop();
console.log(fruits);   // ["apple", "banana", "cherry"]

// unshift() — add to beginning
fruits.unshift("mango");
console.log(fruits);   // ["mango", "apple", "banana", "cherry"]

// shift() — remove first element
fruits.shift();
console.log(fruits);   // ["apple", "banana", "cherry"]

// splice(start, deleteCount, newItem) — modify in place
fruits.splice(1, 1, "grape");
console.log(fruits);   // ["apple", "grape", "cherry"]

// slice(start, end) — returns a copy, does NOT modify original
const slicedFruits = fruits.slice(1, 3);
console.log(slicedFruits);   // ["grape", "cherry"]
console.log(fruits);          // ["apple", "grape", "cherry"] ← unchanged

// indexOf() — find position of an element
console.log(fruits.indexOf("grape"));   // 1
console.log(fruits.indexOf("mango"));   // -1 (not found)

// sort() — alphabetical sort
fruits.sort();
console.log(fruits);   // ["apple", "cherry", "grape"]

// sort() with comparison function — numerical sort
const numbers = [40, 1, 5, 200];
numbers.sort((a, b) => a - b);
console.log(numbers);   // [1, 5, 40, 200]

// concat() — combine two arrays
const veggies = ["carrot", "pea"];
const food = fruits.concat(veggies);
console.log(food);   // ["apple", "cherry", "grape", "carrot", "pea"]

// reverse() — reverse the order
food.reverse();
console.log(food);   // ["pea", "carrot", "grape", "cherry", "apple"]
```

### ⚠️ Common Mistakes

| Mistake | Problem | Fix |
|--------|---------|-----|
| Using `slice` when you want to modify | `slice` returns a copy, doesn't change original | Use `splice` to modify |
| `indexOf` returning `-1` and not checking | Causes bugs when element doesn't exist | Always check `!== -1` |
| Forgetting `sort` is alphabetical by default | `[10, 9, 2].sort()` → `[10, 2, 9]` | Use `(a,b) => a-b` for numbers |

### 🌍 Real-World Application
> **Todo list app** — `push` adds new tasks, `splice` removes a completed task from the middle, `sort` reorders tasks by priority, and `slice` paginates tasks showing 10 per page.

---

## 3. Iterating Arrays

### 🧠 Mental Model
Iterating is like a **conveyor belt** — each item passes in front of you one by one and you do something with it.

### 💻 Code Examples

```javascript
const fruits = ['apple', 'banana', 'orange', 'strawberry'];

// Classic for loop — full control over index
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
// Output: apple, banana, orange, strawberry

// for...of loop — cleaner syntax when you don't need the index
for (const fruit of fruits) {
    console.log(fruit);
}
```

### 🌍 Real-World Application
> **Displaying a product list** — A clothing website loops through an array of products and renders each one as a card on the page.

---

## 4. Array Higher-Order Methods

> 💡 These methods accept a **function as an argument**, making your code shorter and more expressive.

---

### 4.1 `forEach` — Do something for each element

#### 🧠 Mental Model
Like a **postman** — visits every house (element) and delivers a letter (executes a function). The postman doesn't bring back any packages — `forEach` returns nothing.

#### Key Points
- ✅ Iterates through every element
- ✅ Applies a function to each element
- ✅ Useful for performing actions (logging, sending emails, updating DOM)
- ❌ Does **not** create a new array

```javascript
// Example: Send a welcome email to each user
function sendWelcomeEmail(email) {
    console.log(`Welcome email sent to ${email}`);
}

const users = [
    { name: 'Alice', email: 'alice@example.com' },
    { name: 'Bob',   email: 'bob@example.com' },
    { name: 'Charlie', email: 'charlie@example.com' },
];

users.forEach((user) => {
    sendWelcomeEmail(user.email);
});
// Output:
// Welcome email sent to alice@example.com
// Welcome email sent to bob@example.com
// Welcome email sent to charlie@example.com
```

---

### 4.2 `map` — Transform each element into something new

#### 🧠 Mental Model
Like a **factory machine** — raw material (original array) goes in one end, finished product (new array) comes out the other. The original raw material stays untouched.

#### Key Points
- ✅ Creates a **new array**
- ✅ Applies a function to each element
- ✅ Transforms data without modifying the original

```javascript
// Example: Extract prices from a products array
const products = [
    { name: 'Laptop',     price: 1000 },
    { name: 'Smartphone', price: 500  },
    { name: 'Tablet',     price: 300  },
];

products.map((product) => {
    console.log(`The price of ${product.name} is $${product.price}`);
});
// Output:
// The price of Laptop is $1000
// The price of Smartphone is $500
// The price of Tablet is $300

// Extract just the names into a new array
const studentNames = students.map(student => student.name);
// ["Alice", "Bob", "Charlie"]
```

---

### 4.3 `filter` — Keep only elements that pass a test

#### 🧠 Mental Model
Like a **sieve** — pour in all your data, and only the elements that meet your condition fall through to the new array.

#### Key Points
- ✅ Creates a **new array**
- ✅ Only keeps elements where the condition is `true`
- ✅ Great for extracting specific data

```javascript
// Example: Filter products by price range
const products = [
    { name: 'Laptop',     price: 1000 },
    { name: 'Smartphone', price: 500  },
    { name: 'Tablet',     price: 300  },
    { name: 'Keyboard',   price: 50   },
];

function filterProductsByPriceRange(products, minPrice, maxPrice) {
    return products.filter(
        (product) => product.price >= minPrice && product.price <= maxPrice
    );
}

const minPrice = 100;
const maxPrice = 500;
const filteredProducts = filterProductsByPriceRange(products, minPrice, maxPrice);

filteredProducts.forEach((product) => {
    console.log(`${product.name} is of $${product.price}`);
});
// Output:
// Smartphone is of $500
// Tablet is of $300

// Filter students aged 23 or older
const adults = students.filter(student => student.age >= 23);
```

---

### 4.4 `reduce` — Collapse array into a single value

#### 🧠 Mental Model
Like a **snowball rolling downhill** — it picks up more snow (accumulates values) as it rolls through each element, ending up as one big ball (a single value).

#### Key Points
- ✅ Reduces an array to a **single value**
- ✅ Applies a function to each element, building up a result
- ✅ Useful for sums, totals, averages, and aggregations

```javascript
// Example: Calculate total order value
const orderPrices = [50, 30, 25, 40, 15];

const totalOrderValue = orderPrices.reduce(
    (total, price) => total + price, 0
);

console.log('The total value of the order is', totalOrderValue);
// Output: The total value of the order is 160
```

> **How it works step by step:**
> - Start: total = 0
> - Step 1: 0 + 50 = 50
> - Step 2: 50 + 30 = 80
> - Step 3: 80 + 25 = 105
> - Step 4: 105 + 40 = 145
> - Step 5: 145 + 15 = **160** ✅

---

### 4.5 `find` — Get the first element that matches

#### 🧠 Mental Model
Like a **detective** scanning through a crowd — stops the moment they find the person they're looking for. Returns just **one item** (not an array).

#### Key Points
- ✅ Returns the **first element** that satisfies the condition
- ✅ Useful for searching specific data
- ❌ Returns `undefined` if not found

```javascript
// Example: Find an employee by ID
const employees = [
    { id: 1, name: 'Alice', Eid: 'EMP001', Role: 'Manager',  Designation: 'Project Manager',   Experience: '5 years' },
    { id: 2, name: 'Bob',   Eid: 'EMP002', Role: 'Engineer', Designation: 'Software Engineer', Experience: '3 years' },
    { id: 3, name: 'Charlie', Eid: 'EMP003', Role: 'Analyst', Designation: 'Data Analyst',     Experience: '2 years' },
];

const employee = employees.find((e) => e.id === 2);
console.log(`Name: ${employee.name}`);
console.log(`Eid: ${employee.Eid}`);
console.log(`Role: ${employee.Role}`);
// Output:
// Name: Bob
// Eid: EMP002
// Role: Engineer

// Find a student by name
const student = students.find(student => student.name === "Charlie");
console.log(student.age);   // 28
```

---

### 🔄 Quick Comparison: forEach vs map vs filter vs reduce vs find

| Method | Returns | Modifies Original? | Use When... |
|--------|---------|-------------------|-------------|
| `forEach` | `undefined` | No | You just want to **do something** for each item |
| `map` | New array (same length) | No | You want to **transform** every item |
| `filter` | New array (shorter/equal) | No | You want to **keep** only some items |
| `reduce` | Single value | No | You want to **combine** all items into one result |
| `find` | Single item or `undefined` | No | You want to **locate** one specific item |

### 🌍 Real-World Applications
> - **`forEach`** — Send notification emails to all subscribers
> - **`map`** — Convert a list of prices from USD to NPR
> - **`filter`** — Show only in-stock products on a store page
> - **`reduce`** — Calculate total bill in a food delivery app
> - **`find`** — Look up a user by their username at login

---

## 5. 2D Arrays (Nested Arrays)

### 🧠 Mental Model
A 2D array is like a **spreadsheet or grid** — rows and columns. To reach a cell, you need to say which **row** first, then which **column**.

```
           Col[0]  Col[1]  Col[2]
Row[0] → [  1,      2,      3  ]
Row[1] → [  4,      5,      6  ]
Row[2] → [  7,      8,      9  ]
```

`grid[1][2]` → Row 1, Column 2 → **6**

### 💻 Code Examples

```javascript
// Creating a 2D array (matrix)
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Accessing elements: [row][col]
console.log(matrix[0][0]);   // 1  (top-left)
console.log(matrix[1][2]);   // 6  (middle-right)
console.log(matrix[2][1]);   // 8  (bottom-middle)

// Iterating through a 2D array (nested loops)
for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
        console.log(`Element at (${i}, ${j}): ${matrix[i][j]}`);
    }
}
```

### 🎬 Project: Movie Theater Seat Booking

A real-world use of 2D arrays — each seat is tracked by row and column. `'O'` = available, `'X'` = booked.

**HTML Structure:**
```html
<div id="seating-chart" class="seating-chart">
    <div class="seat available" onclick="bookSeat(0, 0)">A1</div>
    <div class="seat available" onclick="bookSeat(0, 1)">A2</div>
    <div class="seat available" onclick="bookSeat(0, 2)">A3</div>
    <div class="seat available" onclick="bookSeat(1, 0)">B1</div>
    <!-- ... more seats ... -->
</div>
<button class="select-button" onclick="bookRandomSeat()">Select Random Seat</button>
```

**CSS Styling:**
```css
.seating-chart {
    display: grid;
    grid-template-columns: repeat(3, 70px);
    gap: 10px;
    justify-content: center;
}

.seat {
    width: 70px; height: 40px;
    text-align: center; line-height: 40px;
    border: 1px solid #ccc; cursor: pointer;
}

.available { background-color: #7FFF00; }   /* Green */
.booked    { background-color: #FF0000;     /* Red */
             color: white; cursor: not-allowed; }

.select-button {
    width: 100%; padding: 10px; margin: 10px;
    background-color: #007BFF; color: white;
    border: none; cursor: pointer;
}
```

**JavaScript Logic:**
```javascript
// 2D array: 'X' = booked, 'O' = available
const theaterSeats = [
    ['X', 'O', 'X'],
    ['O', 'X', 'O'],
    ['X', 'O', 'X']
];

// Book a specific seat
function bookSeat(row, col) {
    if (theaterSeats[row][col] === 'O') {
        theaterSeats[row][col] = 'X';
        updateSeatStatus(row, col, 'booked');
        alert(`Seat ${String.fromCharCode(65 + row)}${col + 1} is booked.`);
    } else {
        alert(`Seat ${String.fromCharCode(65 + row)}${col + 1} is already taken.`);
    }
}

// Update the visual status of a seat
function updateSeatStatus(row, col, status) {
    const seats = document.getElementsByClassName('seat');
    const index = row * 3 + col;
    seats[index].classList.remove('available', 'booked');
    seats[index].classList.add(status);
}

// Randomly book an available seat
function bookRandomSeat() {
    const availableSeats = [];

    for (let row = 0; row < theaterSeats.length; row++) {
        for (let col = 0; col < theaterSeats[row].length; col++) {
            if (theaterSeats[row][col] === 'O') {
                availableSeats.push({ row, col });
            }
        }
    }

    if (availableSeats.length > 0) {
        const randomIndex = Math.floor(Math.random() * availableSeats.length);
        const { row, col } = availableSeats[randomIndex];
        bookSeat(row, col);
    } else {
        alert('All seats are already booked.');
    }
}
```

### 🌍 Real-World Applications
> - **Spreadsheets** — Google Sheets data is essentially a 2D array
> - **Game boards** — Chess, Battleship, Sudoku all use 2D arrays
> - **Image pixels** — A photo is a 2D grid of color values
> - **Seat booking** — Cinemas, airlines, concert halls

---

## 6. Classes & Objects

### 🧠 Mental Model
A **class** is like an **architectural blueprint** for a house. The blueprint itself isn't a house — but you can use it to build many houses, each with the same structure but different details (different paint colour, different furniture).

An **object** is one actual house built from that blueprint.

```
Blueprint (Class) → Person
                    ├── Properties: name, age
                    └── Methods: sayHello()

Built House (Object) → person1: { name: "John", age: 30 }
Built House (Object) → person2: { name: "Alice", age: 25 }
```

### 📖 Key Concepts
- **Class** — A blueprint/template that defines structure and behaviour
- **Object** — A specific instance created from a class
- **Properties** — Data stored in the object (name, age)
- **Methods** — Functions that belong to the object (sayHello, getFullName)
- **`constructor`** — A special method called automatically when you create a new object
- **`this`** — Refers to the current object being created/used
- **`new`** — Keyword used to create an instance from a class

### 💻 Code Examples

```javascript
// Class: Person
class Person {
    constructor(firstName, lastName) {
        this.firstName = firstName;   // 'this' refers to the new object
        this.lastName  = lastName;
    }

    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }
}

// Creating instances (objects) from the class
const person1 = new Person("John", "Doe");
const person2 = new Person("Alice", "Smith");

console.log(person1.getFullName());   // "John Doe"
console.log(person2.getFullName());   // "Alice Smith"

// -------------------------------------------------

// Class: Car
class Car {
    constructor(make, model, year) {
        this.make  = make;
        this.model = model;
        this.year  = year;
    }

    startEngine() {
        console.log(`The ${this.make} ${this.model}'s engine is running.`);
    }
}

const myCar = new Car("Toyota", "Camry", 2022);
myCar.startEngine();   // "The Toyota Camry's engine is running."
```

### 🌍 Real-World Application
> **User accounts** — Every user on Instagram is an instance of a `User` class. The class defines: username, email, followers (properties) and `post()`, `follow()`, `like()` (methods). Each individual user is a separate object with their own data.

---

## 7. Function Constructors

### 🧠 Mental Model
Function constructors are the **older way** of doing what classes do. Think of it as writing instructions on a notecard instead of a printed blueprint — same result, slightly less formal.

### 📖 Key Points
- Named with a **capital letter** (convention: `Car`, not `car`)
- Used with the `new` keyword
- `this` inside sets properties on the new object

### 💻 Code Example

```javascript
// Function Constructor
function Car(make, model) {
    this.make  = make;
    this.model = model;
}

const car1 = new Car("Toyota", "Camry");
const car2 = new Car("Honda",  "Civic");

console.log('Car1 details are', car1);
// Car1 details are { make: 'Toyota', model: 'Camry' }

console.log('Car2 details are', car2);
// Car2 details are { make: 'Honda', model: 'Civic' }
```

> 💡 **Class vs Function Constructor:** Modern JavaScript prefers `class` syntax — it's cleaner and easier to read. Function constructors are older but still work and appear in legacy code.

---

## 8. Ad Hoc Objects (Object Literals)

### 🧠 Mental Model
An **object literal** is like quickly scribbling a note with specific details. No blueprint needed — you just write down the properties directly in `{ }`. Good for one-time use objects.

### 💻 Code Example

```javascript
// Ad hoc object — no class needed
const person = {
    firstName: "Alice",
    lastName:  "Johnson",
    getFullName: function() {
        return `${this.firstName} ${this.lastName}`;
    }
};

console.log(person.getFullName());   // "Alice Johnson"
```

### 📊 Object Literals vs Function Constructors

| Aspect | Object Literals | Function Constructors |
|--------|----------------|----------------------|
| **Purpose** | Suitable for ad hoc (one-off) objects | Ideal for creating multiple instances with shared properties |
| **Use Case** | Storing a single customer order | Creating many `Car` or `User` instances |
| **Scenario** | Unique details for a specific instance | Managing and modeling multiple similar objects |
| **Advantage** | Quick creation, less code | Structured, organised, reusable |
| **Applicability** | Adaptable for various one-time scenarios | Especially useful for object-oriented programming |

---

## 9. Accessing Object Properties

### 🧠 Mental Model
There are two ways to reach into an object and grab a value:

- **Dot notation** (`.`) — Like pressing a labelled button on a vending machine. You know the label in advance.
- **Bracket notation** (`[]`) — Like typing a code into a keypad. Useful when the code (property name) is stored in a variable, or has special characters.

### 💻 Code Examples

```javascript
// DOT NOTATION
const person = {
    firstName: "John",
    lastName:  "Doe",
    age: 30
};

console.log(person.firstName);   // "John"
console.log(person.lastName);    // "Doe"
console.log(person.age);         // 30

// -------------------------------------------------

// BRACKET NOTATION — for property names with spaces/special chars
const person2 = {
    "first name": "John",
    "last name":  "Doe",
    age: 30
};

console.log(person2["first name"]);   // "John"
console.log(person2["last name"]);    // "Doe"
console.log(person2["age"]);          // 30

// BRACKET NOTATION — for DYNAMIC property access
const propertyName = "firstName";
console.log(person[propertyName]);    // "John"
// ↑ Useful when you don't know the property name until runtime
```

### ⚠️ When to Use Which?

| Use Dot (`.`) | Use Brackets (`[]`) |
|--------------|-------------------|
| Property name is simple (no spaces) | Property name has spaces or special characters |
| You know the property name in advance | Property name is stored in a variable (dynamic) |
| Cleaner and more readable | More flexible |

---

## 10. Array of Objects

### 🧠 Mental Model
Imagine a **filing cabinet** — each drawer (array slot) contains a folder (object) with detailed information inside. You use the drawer number (index) to find the right folder, then open it with dot notation to read specific details.

```
students[0] → { name: "Alice", age: 25 }
students[1] → { name: "Bob",   age: 22 }
students[2] → { name: "Charlie", age: 28 }
```

### 💻 Code Examples

```javascript
// Creating an array of objects
const students = [
    { name: "Alice",   age: 25 },
    { name: "Bob",     age: 22 },
    { name: "Charlie", age: 28 }
];

// Accessing elements: array index + dot notation
console.log(students[0].name);   // "Alice"
console.log(students[2].age);    // 28

// Modifying properties
students[1].name = "Robert";
students[2].age  = 29;

// Adding a new object
students.push({ name: "David", age: 20 });

// Removing the last object
const removedStudent = students.pop();

// Looping — for loop
for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
}

// Looping — forEach
students.forEach(function(student) {
    console.log(student.name);
});
// Output: Alice, Bob, Charlie

// Filtering — keep students aged 23+
const adults = students.filter(student => student.age >= 23);
// [{ name: "Alice", age: 25 }, { name: "Charlie", age: 28 }]

// Mapping — extract just names
const studentNames = students.map(student => student.name);
// ["Alice", "Bob", "Charlie"]

// Finding — search by name
const found = students.find(student => student.name === "Charlie");
console.log(found.age);   // 28
```

### 🌍 Real-World Application
> **Contact list app** — Your phone's contacts are an array of objects. Each contact object has name, phone, email. You `filter` to search, `map` to display names in a list, and `find` to open a specific contact.

---

## 11. Nested Array of Objects

### 🧠 Mental Model
Think of **Russian nesting dolls (Matryoshka)** — open one doll and there's another inside. Objects can contain arrays, which contain more objects, which contain more arrays. You chain your access: `array[index].property[index].deeperProperty`.

### 💻 Code Examples

```javascript
const arrayOfObjects = [
    // Object 1: has a nested array (hobbies) and a nested object (address)
    {
        name: 'John',
        age: 25,
        hobbies: ['Reading', 'Traveling'],
        address: {
            street: '123 Main St',
            city:   'New York',
            zip:    '10001'
        }
    },
    // Object 2: nested array of strings + array of objects (projects)
    {
        name: 'Alice',
        age: 30,
        skills: ['JavaScript', 'React', 'Node.js'],
        projects: [
            { title: 'Project A', completed: true  },
            { title: 'Project B', completed: false }
        ]
    },
    // Object 3: nested array and nested object
    {
        title: 'Special Object',
        data: [1, 2, 3],
        metadata: { key: 'value' }
    },
    // Object 4: empty object
    {},
    // Object 5: nested 2D array inside an object
    {
        anotherObject: true,
        nestedArrays: [
            [1, 2, 3],
            ['a', 'b', 'c']
        ],
        additionalProperty: 'Extra'
    }
];

// Accessing nested properties
console.log(arrayOfObjects[0].name);          // "John"
console.log(arrayOfObjects[0].hobbies[0]);    // "Reading"
console.log(arrayOfObjects[0].address.city);  // "New York"

console.log(arrayOfObjects[1].skills[2]);           // "Node.js"
console.log(arrayOfObjects[1].projects[0].title);   // "Project A"

console.log(arrayOfObjects[4].nestedArrays[1][2]);  // "c"
```

### 🌍 Real-World Application
> **Social media profile** — A user profile is a deeply nested object: `user.posts[0].comments[2].likes` — reaching down through the user, into their posts array, into a specific post, into its comments, to get the like count.

---

## 12. String Manipulation

### 🧠 Mental Model
A string is like a **necklace of beads** — each bead is a character. You can measure it, cut it, search it, or reshape it.

### 💻 Code Examples

```javascript
const message = "Hello, World!";

// Length
console.log(message.length);              // 13

// Accessing characters
console.log(message[0]);                  // "H"
console.log(message.charAt(7));           // "W"

// Converting case
console.log(message.toUpperCase());       // "HELLO, WORLD!"
console.log(message.toLowerCase());       // "hello, world!"

// Finding text
console.log(message.includes("World"));  // true
console.log(message.indexOf("World"));   // 7

// Extracting parts
console.log(message.slice(7, 12));       // "World"
console.log(message.substring(0, 5));    // "Hello"

// Replacing
console.log(message.replace("World", "JavaScript"));  // "Hello, JavaScript!"

// Splitting into array
const words = message.split(", ");
console.log(words);                       // ["Hello", "World!"]

// Trimming whitespace
const messy = "   hello   ";
console.log(messy.trim());                // "hello"

// Template literals — embed variables in strings
const name = "Alice";
const age = 25;
console.log(`My name is ${name} and I am ${age} years old.`);
// "My name is Alice and I am 25 years old."
```

### 🌍 Real-World Application
> **Form validation** — When a user signs up, you `trim()` their input to remove accidental spaces, `toLowerCase()` their email for consistent storage, and `includes()` to check if their password contains their name.

---

## 13. Quick Reference Cheatsheet

```javascript
// ═══════════════════════════════════════
//  ARRAYS
// ═══════════════════════════════════════
const arr = [1, 2, 3];
arr.push(4)          // add to end        → [1,2,3,4]
arr.pop()            // remove from end   → [1,2,3]
arr.unshift(0)       // add to front      → [0,1,2,3]
arr.shift()          // remove from front → [1,2,3]
arr.splice(1,1,'x')  // modify in place   → [1,'x',3]
arr.slice(0,2)       // copy portion      → [1,2]  (original unchanged)
arr.indexOf(2)       // find index        → 1
arr.sort()           // sort alphabetically
arr.length           // count elements    → 3

// ═══════════════════════════════════════
//  HIGHER-ORDER METHODS
// ═══════════════════════════════════════
arr.forEach(x => console.log(x))         // do something, returns nothing
arr.map(x => x * 2)                      // transform → new array
arr.filter(x => x > 1)                   // keep matching → new array
arr.reduce((acc, x) => acc + x, 0)       // collapse → single value
arr.find(x => x === 2)                   // first match → single item

// ═══════════════════════════════════════
//  2D ARRAYS
// ═══════════════════════════════════════
const grid = [[1,2],[3,4]];
grid[0][1]   // row 0, col 1 → 2

// ═══════════════════════════════════════
//  CLASSES
// ═══════════════════════════════════════
class Person {
    constructor(name) { this.name = name; }
    greet() { return `Hi, I'm ${this.name}`; }
}
const p = new Person("Alice");
p.greet();   // "Hi, I'm Alice"

// ═══════════════════════════════════════
//  OBJECTS
// ═══════════════════════════════════════
const obj = { name: "Alice", age: 25 };
obj.name          // dot notation   → "Alice"
obj["name"]       // bracket notation → "Alice"
const key = "age";
obj[key]          // dynamic access → 25

// ═══════════════════════════════════════
//  ARRAY OF OBJECTS
// ═══════════════════════════════════════
const people = [{name:"Alice",age:25},{name:"Bob",age:22}];
people[0].name          // "Alice"
people.map(p => p.name) // ["Alice","Bob"]
people.filter(p => p.age > 22)  // [{name:"Alice",age:25}]
people.find(p => p.name === "Bob")  // {name:"Bob",age:22}
```

---

*© Prashant Bhattarai — All Rights Reserved*
```bash
npm run dev
```
