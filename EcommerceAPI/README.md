<<<<<<< HEAD
# E-Commerce Product & Order Management REST API

Backend project using Node.js, Express.js, MongoDB and Mongoose.

## Setup

1. Install Node.js and MongoDB Community Server, or use a MongoDB Atlas connection.
2. Open this folder in VS Code.
3. Install packages:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env` and update `MONGO_URI` if needed.
5. Start the server:

   ```bash
   npm run dev
   ```

   Or use `npm start`.

Server default: `http://localhost:5000`

## API endpoints

### Products

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/products` | Add product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

Example POST body:

```json
{
  "productName": "Laptop",
  "category": "Electronics",
  "price": 45000,
  "stock": 10,
  "description": "HP Laptop"
}
```

### Cart

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/cart/add` | Add/increase an item |
| GET | `/api/cart/:customerId` | View customer's cart |
| DELETE | `/api/cart/:customerId/:productId` | Remove an item |

Example POST body:

```json
{
  "customerId": "C101",
  "productId": "PASTE_PRODUCT_ID_HERE",
  "quantity": 2
}
```

### Orders

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/orders` | Place order from cart |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/:id` | Get order by ID |

Example POST body:

```json
{
  "customerId": "C101"
}
```

## Testing flow in Postman

1. Create a product using `POST /api/products`.
2. Copy its `_id` from the response.
3. Add it to the cart using `POST /api/cart/add`.
4. View the cart using `GET /api/cart/C101`.
5. Place the order using `POST /api/orders`.
6. View orders using `GET /api/orders`.

This is an educational assessment starter implementation. Review and test each endpoint against your instructor's complete requirements before submission.
=======
# FSD-MT2_CSE11_2500320100431
MT-2 Practical exam 
>>>>>>> 2f1a73d1b5a1fa74265fec4c3ff49e1978237cad
