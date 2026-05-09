# Bangalore Pincode Explorer

## Overview
A full-stack web application to explore Bangalore pincodes and localities. Users can search by a 6-digit pincode to find areas, or by an area name to find its pincode. The application filters results to ensure only Karnataka/Bangalore data is shown.

## Features
- Pincode → area lookup
- Area name → pincode lookup
- Filtered to Bangalore/Karnataka only
- Unit tested backend
- Clean dark elegant UI with animations

## Tech Stack
- **Frontend:** React (Vite), CSS3 (Custom Design)
- **Backend:** Node.js, Express, Axios
- **Testing:** Jest, Supertest

## Getting Started

### Prerequisites
- Node.js >= 18

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/pincode/:pincode | Get areas by pincode (6-digit validation) |
| GET | /api/area/:areaname | Get pincodes by area name |

## Running Tests
```bash
cd backend
npm test
```

## External API Used
[Post Office Pincode API](http://www.postalpincode.in/Api-Details)

---
Built with ❤️ for Bangalore.
