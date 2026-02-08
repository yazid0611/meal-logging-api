const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 8002;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static data
const staticIngredientsResponse = {
  "food_name": "dishes",
  "dishes": [
    {
      "dish_name": "Grilled chicken breast with white rice and steamed vegetables",
      "confidence": 1,
      "ingredients": [
        {
          "name": "Grilled chicken breast",
          "quantity": 150,
          "unit": "grams"
        },
        {
          "name": "White rice",
          "quantity": 150,
          "unit": "grams"
        },
        {
          "name": "Steamed vegetables (mixed)",
          "quantity": 100,
          "unit": "grams"
        }
      ],
      "nutrition": {
        "calories": 475,
        "protein_g": 53.5,
        "carbs_g": 49,
        "fat_g": 7,
        "sugar_g": 3,
        "sodium_mg": 131
      },
      "allergens": [],
      "serving_size": "One individual meal serving"
    }
  ],
  "drinks": []
};

const staticNutrientsResponse = {
  "dishes": [
    {
      "dish_name": "Grilled chicken breast with white rice and steamed vegetables",
      "macros": {
        "calories": 475,
        "protein_g": 53.5,
        "carbs_g": 49,
        "fat_g": 7,
        "sugar_g": 3,
        "sodium_mg": 131
      },
      "micros": {
        "vitamin_a_mcg": 400,
        "vitamin_b3_mg": 17.35,
        "vitamin_b5_mg": 1.9,
        "vitamin_b6_mg": 1.1,
        "vitamin_b7_mcg": 15.3,
        "vitamin_b9_dfe_mcg": 140,
        "vitamin_c_mg": 25,
        "vitamin_k_mcg": 60,
        "magnesium_mg": 86.5,
        "phosphorus_mg": 432.5,
        "potassium_mg": 827.5,
        "sodium_mg": 122,
        "chlorine_mg": 220.5,
        "choline_mg": 127.5
      }
    }
  ],
  "drinks": [],
  "total": {
    "macros": {
      "calories": 475,
      "protein_g": 53.5,
      "carbs_g": 49,
      "fat_g": 7,
      "sugar_g": 3,
      "sodium_mg": 131
    },
    "micros": {
      "vitamin_b7_mcg": 30.6,
      "vitamin_b3_mg": 34.7,
      "vitamin_b5_mg": 3.8,
      "sodium_mg": 244,
      "vitamin_b6_mg": 2.2,
      "vitamin_a_mcg": 800,
      "vitamin_b9_dfe_mcg": 280,
      "chlorine_mg": 441,
      "choline_mg": 255,
      "vitamin_k_mcg": 120,
      "magnesium_mg": 173,
      "vitamin_c_mg": 50,
      "potassium_mg": 1655,
      "phosphorus_mg": 865
    }
  }
};

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Meal Logging Server',
    endpoints: [
      'POST /v4/ingredients',
      'POST /v5/nutrients/micro'
    ]
  });
});

// Ingredients endpoint
app.post('/v4/ingredients', (req, res) => {
  console.log('Ingredients endpoint called with:', req.body);
  
  // Validate request body
  if (!req.body || !req.body.prompt) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Missing required field: prompt'
    });
  }

  // Simulate processing delay
  setTimeout(() => {
    // Customize response based on prompt if needed
    const response = { ...staticIngredientsResponse };
    
    // If you want to customize the dish name based on prompt
    if (req.body.prompt) {
      response.dishes[0].dish_name = req.body.prompt;
    }

    res.json(response);
  }, 100);
});

// Micros/Macros endpoint
app.post('/v5/nutrients/micro', (req, res) => {
  console.log('Nutrients endpoint called with:', req.body);
  
  // Validate request body
  if (!req.body || !req.body.dishes) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Missing required field: dishes'
    });
  }

  // Simulate processing delay
  setTimeout(() => {
    // Customize response based on input dishes if needed
    const response = { ...staticNutrientsResponse };
    
    // If you want to use the actual dish name from request
    if (req.body.dishes && req.body.dishes.length > 0) {
      response.dishes[0].dish_name = req.body.dishes[0].dish_name;
    }
    console.log('Responding with:', response);
    res.json(response);
  }, 150);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`   GET  http://localhost:${PORT}/`);
  console.log(`   POST http://localhost:${PORT}/v4/ingredients`);
  console.log(`   POST http://localhost:${PORT}/v5/nutrients/micro`);
  console.log(`   GET  http://localhost:${PORT}/health`);
});

module.exports = app;