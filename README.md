# Centrifugo Real-Time Messaging Setup

This project demonstrates how to use Centrifugo as a real-time messaging server with a Node.js backend and a frontend client.

---

## 🧩 Components

- **Centrifugo**: Real-time standalone messaging server using WebSocket.
- **Node.js Backend**: Publishes messages to Centrifugo via HTTP API.
- **Frontend Client**: Subscribes to channels and receives real-time updates.

---

## ⚙️ Setup Instructions

### 1. Install Centrifugo

Download and install Centrifugo from [https://centrifugal.dev/docs/getting-started/](https://centrifugal.dev/docs/getting-started/quickstart)

### 2. Configuration (`config.json`)

```json
{
    "client": {
        "token": {
            "hmac_secret_key": "YOUR_SECRET_KEY"
    },
    "allowed_origins": ["*"]
  },
  "channel": {
      "without_namespace": {
          "allow_subscribe_for_client": true
    }
  },
  "client_connect": {
      "anonymous": true
  },
  "admin": {
      "enabled": true,
    "password": "admin_password",
    "secret": "admin_secret"
  },
  "http_api": {
      "key": "YOUR_API_KEY"
  }
}
```

## 🔄 Architecture Flow Overview
**Frontend** connects to Centrifugo via WebSocket.
**Frontend** subscribes to a channel (e.g., "demo").
**Backend** publishes messages to Centrifugo via HTTP API.
**Centrifugo** pushes the message to all subscribed clients in real-time.

## Server Routes

POST /publish
- Purpose: Publishes a message to a Centrifugo channel.
- Request Body:
  {
    "channel": "demo",
    "data": {
      "message": "Hello from Node.js!"
    }
  }

## Testing Steps

1. Start Centrifugo
   centrifugo --config=config.json

2. Start Node.js Server
   node server.js

3. Open Frontend
   Open index.html in a browser. You should see:
   - Connected to Centrifugo
   - Successfully subscribed to demo

4. Publish a Message
   curl -X POST http://localhost:3000/publish      -H "Content-Type: application/json"      -d '{"channel": "demo", "data": {"message": "Hello from Node.js!"}}'



## Flow Diagram

Frontend Client (HTML + JS)
        |
        | WebSocket connection
        v
Centrifugo Server (WebSocket + HTTP)
        ^
        | HTTP POST /publish
        |
Node.js Backend (Express Server)