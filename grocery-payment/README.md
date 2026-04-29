# 💳 Payment & Checkout Module
## Online Grocery Order Management System — VS Code Setup

---

## 📁 Project Structure
```
grocery-payment/
├── backend/                  ← Spring Boot REST API (Java)
│   ├── pom.xml
│   ├── data/
│   │   ├── cards.txt         ← Saved card data
│   │   └── payments.txt      ← Payment records
│   └── src/main/java/com/grocery/payment/
│       ├── PaymentApplication.java
│       ├── config/CorsConfig.java
│       ├── model/            ← Card, Payment (abstract), Visa, MC, Amex, Factory
│       ├── service/          ← CardService (CRUD), PaymentService
│       └── controller/       ← CardController, PaymentController (REST)
│
└── frontend/                 ← Pure HTML + CSS + JS
    ├── index.html
    ├── css/style.css
    ├── js/api.js             ← Shared fetch calls to backend
    └── pages/
        ├── checkout.html     ← Step 1: Order + Delivery
        ├── payment.html      ← Step 2: Card Selection + Pay
        ├── manageCards.html  ← Step 3: CRUD card manager
        └── confirmation.html ← Step 4: Receipt
```

---

## 🚀 HOW TO RUN IN VS CODE

### STEP 1 — Install Requirements
- Java 17 JDK: https://www.oracle.com/java/technologies/downloads/#java17
- VS Code: https://code.visualstudio.com
- VS Code Extensions to install:
  - **Extension Pack for Java** (by Microsoft)
  - **Spring Boot Extension Pack** (by VMware)
  - **Live Server** (by Ritwick Dey)

### STEP 2 — Open Project in VS Code
1. Open VS Code
2. File → Open Folder → select the `grocery-payment` folder
3. Click YES if it asks to trust the workspace

### STEP 3 — Run the Backend
1. In VS Code, open `backend/src/main/java/com/grocery/payment/PaymentApplication.java`
2. You will see a green ▶ Run button above `public static void main`
3. Click it → select "Run Java"
4. Wait for the terminal to show:
   ```
   ✅ Payment Backend Running at: http://localhost:8080
   ```

### STEP 4 — Run the Frontend
1. In the VS Code file tree, right-click `frontend/index.html`
2. Select **"Open with Live Server"**
3. Browser opens automatically at `http://127.0.0.1:5500`
4. Start using the app!

---

## 🌐 Pages
| Page              | URL (Live Server)                              |
|-------------------|------------------------------------------------|
| Checkout          | http://127.0.0.1:5500/pages/checkout.html      |
| Payment           | http://127.0.0.1:5500/pages/payment.html       |
| Manage Cards      | http://127.0.0.1:5500/pages/manageCards.html   |
| Confirmation      | http://127.0.0.1:5500/pages/confirmation.html  |

## 🔌 Backend API Endpoints
| Method | URL                      | Description          |
|--------|--------------------------|----------------------|
| GET    | /api/cards               | Get all cards        |
| POST   | /api/cards               | Add new card         |
| PUT    | /api/cards/{id}          | Update card          |
| DELETE | /api/cards/{id}          | Delete card          |
| POST   | /api/payment/process     | Process payment      |
| GET    | /api/payment/history     | Get all payments     |
| GET    | /api/payment/order-id    | Generate order ID    |

---

## ⚠️ Troubleshooting
| Problem                        | Fix                                          |
|--------------------------------|----------------------------------------------|
| "Cannot connect to backend"    | Make sure Spring Boot is running on port 8080|
| Maven download fails           | Switch to mobile hotspot and reload Maven    |
| Live Server not showing        | Install "Live Server" extension in VS Code   |
| Port 8080 in use               | Change `server.port=8081` in application.properties |
