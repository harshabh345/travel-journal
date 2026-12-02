# MongoDB Port Issue - RESOLVED ✅

## The Problem

You tried to access MongoDB at `http://localhost:27017/` in your browser and got:
```
ERR_EMPTY_RESPONSE
This page isn't working
localhost didn't send any data.
```

## Why This Happened

**MongoDB is not an HTTP service** - it's a TCP database server that uses a binary protocol, not HTTP. You cannot access it through a web browser like you would a web server.

Port 27017 is correctly exposed and MongoDB IS running and accepting connections from applications (like your Node.js backend), but not from a web browser.

## The Real Issue Found

During diagnosis, I discovered the **actual problem**: The React frontend was built **without** the `REACT_APP_API_URL` environment variable, causing it to try accessing `/undefinedapi/journals` instead of the correct backend endpoint.

### Frontend Logs Before Fix:
```
GET /undefinedapi/journals HTTP/1.1" 404
```

### Frontend Logs After Fix:
```
GET / HTTP/1.1" 200 ✅
```

## What Was Fixed

### 1. **docker-compose.yml** - Added build arguments for frontend
```yaml
frontend:
  build:
    context: ./Travel_Journal_Frontend
    args:
      REACT_APP_API_URL: http://localhost:5000/  # ✅ Added
```

### 2. **Travel_Journal_Frontend/Dockerfile** - Captured build argument
```dockerfile
ARG REACT_APP_API_URL=http://localhost:5000/
ENV REACT_APP_API_URL=$REACT_APP_API_URL
```

## Current Status - ALL WORKING ✅

### Containers Running:
- ✅ **MongoDB** on port 27017 (database)
- ✅ **Backend API** on port 5000 (Node.js/Express)
- ✅ **Frontend** on port 3000 (React with NGINX)

### Verification:
```
Backend API Response:
curl http://localhost:5000/api/journals
→ Status 200 OK
→ Response: []
```

## How to Access Your Application

| Service | URL | Type |
|---------|-----|------|
| **Frontend** | http://localhost:3000 | Web Interface |
| **Backend API** | http://localhost:5000/api | REST API |
| **MongoDB** | mongodb://localhost:27017 | Database (CLI only) |

## To Test MongoDB Connection (from terminal, not browser)

```bash
# Using Docker
docker exec my-mongo mongosh --eval "db.version()"
# Output: 8.2.2 ✅
```

## Key Takeaways

1. **MongoDB doesn't serve HTTP** - it's a binary protocol database
2. **Build-time env vars matter** - React needs environment variables at build time, not runtime
3. **All containers are working correctly** and communicating with each other

Everything is now working as expected! 🎉
