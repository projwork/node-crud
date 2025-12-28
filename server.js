const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory array to store cities
let cities = [];
let nextId = 1;

// GET /cities - Get all cities
app.get('/cities', (req, res) => {
  res.json(cities);
});

// GET /cities/:id - Get a city by ID
app.get('/cities/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const city = cities.find(c => c.id === id);
  
  if (!city) {
    return res.status(404).json({ error: 'City not found' });
  }
  
  res.json(city);
});

// POST /cities - Create a new city
app.post('/cities', (req, res) => {
  const { name, country, population } = req.body;
  
  // Basic validation
  if (!name || !country) {
    return res.status(400).json({ error: 'Name and country are required' });
  }
  
  const newCity = {
    id: nextId++,
    name,
    country,
    population: population || null,
    createdAt: new Date().toISOString()
  };
  
  cities.push(newCity);
  res.status(201).json(newCity);
});

// PUT /cities/:id - Update a city
app.put('/cities/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const cityIndex = cities.findIndex(c => c.id === id);
  
  if (cityIndex === -1) {
    return res.status(404).json({ error: 'City not found' });
  }
  
  const { name, country, population } = req.body;
  
  // Update city properties
  if (name) cities[cityIndex].name = name;
  if (country) cities[cityIndex].country = country;
  if (population !== undefined) cities[cityIndex].population = population;
  cities[cityIndex].updatedAt = new Date().toISOString();
  
  res.json(cities[cityIndex]);
});

// DELETE /cities/:id - Delete a city
app.delete('/cities/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const cityIndex = cities.findIndex(c => c.id === id);
  
  if (cityIndex === -1) {
    return res.status(404).json({ error: 'City not found' });
  }
  
  const deletedCity = cities.splice(cityIndex, 1)[0];
  res.json({ message: 'City deleted successfully', city: deletedCity });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'City CRUD API',
    endpoints: {
      'GET /cities': 'Get all cities',
      'GET /cities/:id': 'Get a city by ID',
      'POST /cities': 'Create a new city',
      'PUT /cities/:id': 'Update a city',
      'DELETE /cities/:id': 'Delete a city'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

