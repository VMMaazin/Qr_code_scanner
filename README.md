# Smart QR Product Scanner

Smart QR Product Scanner is a production-ready MERN stack project that reads QR codes from an ESP32-CAM live stream, fetches matching products from MongoDB, and gives admins a clean CRUD panel for managing inventory.

## Features

- ESP32-CAM stream URL entry and live preview
- QR scanning from the MJPEG stream using `jsQR`
- Backend stream proxy to avoid common browser canvas/CORS scan failures
- Product lookup by QR product ID
- Admin create, edit, delete, and image upload
- Scan history, toast notifications, loading states, invalid QR handling
- Product expiry warnings and stock status labels
- Dark responsive glassmorphism UI
- REST API with validation, async controllers, CORS, dotenv, and centralized errors

## Project Structure

```text
smart-qr-product-scanner/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      seed/
      utils/
      validation/
    uploads/
    .env.example
    package.json
  frontend/
    src/
      api/
      components/
      context/
      pages/
      utils/
    .env.example
    package.json
```

## Prerequisites

- Node.js 18+
- MongoDB local or MongoDB Atlas
- ESP32-CAM stream URL, for example `http://192.168.1.5:81/stream`

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Configure backend environment:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_qr_product_scanner
CLIENT_URL=http://localhost:5173
ALLOWED_STREAM_HOSTS=192.168.1.5,localhost,127.0.0.1
```

3. Configure frontend environment:

```bash
cp frontend/.env.example frontend/.env
```

Update `frontend/.env` if needed:

```env
VITE_API_BASE_URL=http://localhost:5000
```

4. Seed MongoDB with sample products:

```bash
npm run seed
```

5. Start both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend API: `http://localhost:5000/api`

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/products` | List all products |
| `GET` | `/api/products/:id` | Fetch by product ID, for example `PRD101` |
| `POST` | `/api/products` | Create product with optional image upload |
| `PUT` | `/api/products/:id` | Update product with optional image upload |
| `DELETE` | `/api/products/:id` | Delete product |
| `GET` | `/api/stream-proxy?url=...` | Proxy allowed ESP32-CAM streams |

## QR Testing

Seed data includes:

```json
{
  "productId": "PRD101",
  "name": "Oreo Biscuit",
  "price": 20,
  "expiryDate": "2026-08-12",
  "stock": 50
}
```

Create a QR code containing `PRD101`, point the ESP32-CAM at it, then click **Start Scanner**.

## Production Notes

- Add only trusted ESP32-CAM hosts to `ALLOWED_STREAM_HOSTS`.
- Use MongoDB Atlas or a managed MongoDB instance for deployment.
- Serve uploads from durable object storage in large deployments.
- Set `NODE_ENV=production` and configure a production `CLIENT_URL`.
