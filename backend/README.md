# Cravio Backend

Base URL (default Eclipse WTP context root): `http://localhost:8080/backend`

- Authentication: Session-based (`JSESSIONID` cookie set by `POST /api/auth/login`).
- Content-Type: `application/json` for all request and response payloads.
- Environment variables required on Tomcat launch (`Environment` tab or `setenv.bat`):
  - `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`
  - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (for Razorpay endpoints)
  - `CORS_ALLOWED_ORIGINS` (optional; `http://localhost:*` and `http://127.0.0.1:*` are allowed by default)

---

## REST API Endpoints (25 Total)

### Auth and User
| Method | Endpoint | Description | Auth | Sample Body |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | Create a new user | No | `{"name":"Suraj","email":"suraj@example.com","password":"secret123","phone":"9876543210"}` |
| `POST` | `/api/auth/login` | Check credentials, start session | No | `{"email":"suraj@example.com","password":"secret123"}` |
| `POST` | `/api/auth/logout` | End the session | Yes | — |
| `GET` | `/api/auth/me` | Logged-in user's details | Yes | — |
| `PUT` | `/api/users/profile` | Update profile | Yes | `{"name":"Suraj A","phone":"9876543210"}` |

### Address
| Method | Endpoint | Description | Auth | Sample Body |
|---|---|---|---|---|
| `GET` | `/api/addresses` | List my addresses | Yes | — |
| `POST` | `/api/addresses` | Add an address | Yes | `{"addressLine":"12 MG Road","city":"Bengaluru","pincode":"560001","isDefault":true}` |
| `PUT` | `/api/addresses/{id}` | Edit an address | Yes | `{"addressLine":"45 Indiranagar","city":"Bengaluru","pincode":"560038","isDefault":true}` |
| `DELETE` | `/api/addresses/{id}` | Delete an address | Yes | — |

### Restaurant
| Method | Endpoint | Description | Auth | Notes |
|---|---|---|---|---|
| `GET` | `/api/restaurants` | List restaurants | No | Optional query params: `?search=`, `?cuisine=`, `?page=1&limit=20` |
| `GET` | `/api/restaurants/{id}` | One restaurant | No | — |

### Menu
| Method | Endpoint | Description | Auth | Notes |
|---|---|---|---|---|
| `GET` | `/api/restaurants/{id}/menu` | Menu items of a restaurant | No | Optional `?available=true` |
| `GET` | `/api/menu/{id}` | One menu item | No | — |

### Cart
| Method | Endpoint | Description | Auth | Sample Body |
|---|---|---|---|---|
| `GET` | `/api/cart` | View my cart | Yes | — |
| `POST` | `/api/cart` | Add an item | Yes | `{"menuItemId":1,"quantity":2}` |
| `PUT` | `/api/cart/{id}` | Change quantity | Yes | `{"quantity":3}` (`<= 0` removes item) |
| `DELETE` | `/api/cart/{id}` | Remove one item | Yes | — |
| `DELETE` | `/api/cart` | Empty the cart | Yes | — |

### Order
| Method | Endpoint | Description | Auth | Sample Body |
|---|---|---|---|---|
| `POST` | `/api/orders` | Place an order from the cart | Yes | `{"addressId":1}` |
| `GET` | `/api/orders` | My order history | Yes | — |
| `GET` | `/api/orders/{id}` | One order with its items | Yes | — |
| `PUT` | `/api/orders/{id}/cancel` | Cancel an order (`PENDING` or `CONFIRMED`) | Yes | — |

### Payment
| Method | Endpoint | Description | Auth | Sample Body |
|---|---|---|---|---|
| `POST` | `/api/payments/create` | Create Razorpay order and payment record | Yes | `{"orderId":1}` |
| `POST` | `/api/payments/verify` | Verify Razorpay signature and mark paid | Yes | `{"orderId":1,"razorpayOrderId":"order_...","razorpayPaymentId":"pay_...","razorpaySignature":"..."}` |
| `GET` | `/api/payments/{orderId}` | Payment status of an order | Yes | — |
