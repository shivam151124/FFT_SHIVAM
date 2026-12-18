# QuickBite Food Delivery

A responsive food delivery website built with **Node.js, HTML, CSS, and JavaScript**. It uses no Express, React, or other frameworks.

## Features

- Browse food items by category
- Search dishes by name or description
- Add items to a persistent cart
- Increase, decrease, or remove cart items
- Place an order with customer details
- View placed orders
- Responsive layout for desktop and mobile

## Requirements

- Node.js 18 or newer

## Run the Project

Open a terminal inside the `fooddelivery` folder and run:

```powershell
npm start
```

Or run the server directly:

```powershell
node server.js
```

Then open:

```text
http://localhost:3000
```

To stop the server, press `Ctrl + C` in the terminal.

## Pages

- `http://localhost:3000/` - Home and menu
- `http://localhost:3000/cart` - Cart and checkout
- `http://localhost:3000/orders` - Order history

## Project Files

```text
home.html    - Home page and food menu
cart.html    - Cart and checkout page
orders.html  - Order history page
styles.css   - Website styling
app.js       - Menu, cart, and order browser logic
server.js    - Node.js server and order API
package.json - Project scripts and metadata
README.md    - Project instructions
```

## API

### Get orders

```text
GET /api/orders
```

### Create an order

```text
POST /api/orders
Content-Type: application/json
```

Example request body:

```json
{
  "customerName": "Aarav Sharma",
  "address": "Delhi, India",
  "items": [
    {
      "name": "Margherita Pizza",
      "quantity": 1,
      "price": 299
    }
  ],
  "total": 348
}
```

Orders are stored in memory and reset when the server restarts.
