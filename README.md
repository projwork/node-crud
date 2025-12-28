# City CRUD REST API

A basic Express.js REST API for managing City resources using an in-memory array.

## Installation

```bash
npm install
```

## Running the Server

```bash
# Start the server
npm start

# Or use nodemon for development (auto-restart on file changes)
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### GET /cities
Get all cities.

**Response:**
```json
[
  {
    "id": 1,
    "name": "New York",
    "country": "USA",
    "population": 8336817,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### GET /cities/:id
Get a city by ID.

**Response:**
```json
{
  "id": 1,
  "name": "New York",
  "country": "USA",
  "population": 8336817,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### POST /cities
Create a new city.

**Request Body:**
```json
{
  "name": "London",
  "country": "UK",
  "population": 8982000
}
```

**Response:**
```json
{
  "id": 2,
  "name": "London",
  "country": "UK",
  "population": 8982000,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### PUT /cities/:id
Update a city.

**Request Body:**
```json
{
  "name": "New York City",
  "population": 8400000
}
```

**Response:**
```json
{
  "id": 1,
  "name": "New York City",
  "country": "USA",
  "population": 8400000,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T01:00:00.000Z"
}
```

### DELETE /cities/:id
Delete a city.

**Response:**
```json
{
  "message": "City deleted successfully",
  "city": {
    "id": 1,
    "name": "New York",
    "country": "USA",
    "population": 8336817,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Example Usage

### Create a city
```bash
curl -X POST http://localhost:3000/cities \
  -H "Content-Type: application/json" \
  -d '{"name": "Paris", "country": "France", "population": 2161000}'
```

### Get all cities
```bash
curl http://localhost:3000/cities
```

### Get a specific city
```bash
curl http://localhost:3000/cities/1
```

### Update a city
```bash
curl -X PUT http://localhost:3000/cities/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Paris", "population": 2200000}'
```

### Delete a city
```bash
curl -X DELETE http://localhost:3000/cities/1
```

## Notes

- Data is stored in-memory and will be lost when the server restarts
- City IDs are auto-incremented
- `name` and `country` are required fields when creating a city
- `population` is optional

