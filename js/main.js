var recipes = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "gourmet spaghetti carbonara pasta dish, professional food photography, appetizing",
    imgCover: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop",
    prepTime: 15,
    cookTime: 20,
    totalTime: 35,
    servings: 4,
    difficulty: "Easy",
    category: "Italian",
    ratingsAverage: 4.8,
    ratingsQuantity: 234,
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water"
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg"
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only"
    ]
  },
  {
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    image: "honey garlic salmon with vegetables, gourmet presentation, food photography",
    imgCover: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    servings: 2,
    difficulty: "Easy",
    category: "Seafood",
    ratingsAverage: 4.9,
    ratingsQuantity: 187,
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "35g",
      carbs: "28g",
      fat: "14g",
      fiber: "0g",
      sodium: "720mg"
    },
    tips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal"
    ]
  },
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: "thai green curry with vegetables, vibrant and aromatic, asian cuisine, food photography",
    imgCover: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop",
    prepTime: 15,
    cookTime: 25,
    totalTime: 40,
    servings: 4,
    difficulty: "Intermediate",
    category: "Asian",
    ratingsAverage: 4.7,
    ratingsQuantity: 312,
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice."
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbs: "22g",
      fat: "26g",
      fiber: "5g",
      sodium: "890mg"
    },
    tips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce"
    ]
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "gourmet beef burger with lettuce tomato cheese, professional food photography",
    imgCover: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    prepTime: 15,
    cookTime: 20,
    totalTime: 35,
    servings: 4,
    difficulty: "Easy",
    category: "American",
    ratingsAverage: 4.6,
    ratingsQuantity: 421,
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments"
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbs: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg"
    },
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor"
    ]
  },
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "mediterranean quinoa bowl with vegetables and tahini, healthy food, colorful presentation",
    imgCover: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
    prepTime: 20,
    cookTime: 35,
    totalTime: 55,
    servings: 2,
    difficulty: "Easy",
    category: "Mediterranean",
    ratingsAverage: 4.5,
    ratingsQuantity: 156,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "18g",
      carbs: "58g",
      fat: "20g",
      fiber: "10g",
      sodium: "540mg"
    },
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    image: "chicken tikka masala curry with rice, indian food, professional photography",
    imgCover: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
    prepTime: 20,
    cookTime: 30,
    totalTime: 50,
    servings: 4,
    difficulty: "Intermediate",
    category: "Asian",
    ratingsAverage: 4.7,
    ratingsQuantity: 389,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "38g",
      carbs: "24g",
      fat: "22g",
      fiber: "4g",
      sodium: "760mg"
    },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice"
    ]
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    image: "margherita pizza with fresh basil, italian food, food photography",
    imgCover: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop",
    prepTime: 90,
    cookTime: 12,
    totalTime: 102,
    servings: 2,
    difficulty: "Intermediate",
    category: "Italian",
    ratingsAverage: 4.9,
    ratingsQuantity: 512,
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping"
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbs: "68g",
      fat: "22g",
      fiber: "4g",
      sodium: "920mg"
    },
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture"
    ]
  },
  {
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    image: "beef tacos with toppings, mexican street food, food photography",
    imgCover: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop",
    prepTime: 15,
    cookTime: 20,
    totalTime: 35,
    servings: 4,
    difficulty: "Easy",
    category: "American",
    ratingsAverage: 4.6,
    ratingsQuantity: 278,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa"
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbs: "32g",
      fat: "20g",
      fiber: "4g",
      sodium: "780mg"
    },
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option"
    ]
  },
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "caesar salad with parmesan and croutons, fresh salad, food photography",
    imgCover: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=800&auto=format&fit=crop",
    prepTime: 15,
    cookTime: 0,
    totalTime: 15,
    servings: 2,
    difficulty: "Easy",
    category: "Mediterranean",
    ratingsAverage: 4.4,
    ratingsQuantity: 198,
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper"
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper."
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbs: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg"
    },
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve"
    ]
  },
  {
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    image: "pad thai noodles with shrimp, thai street food, food photography",
    imgCover: "https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=800&auto=format&fit=crop",
    prepTime: 20,
    cookTime: 15,
    totalTime: 35,
    servings: 2,
    difficulty: "Intermediate",
    category: "Asian",
    ratingsAverage: 4.8,
    ratingsQuantity: 445,
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro"
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro."
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "32g",
      carbs: "62g",
      fat: "16g",
      fiber: "4g",
      sodium: "1120mg"
    },
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook"
    ]
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "french onion soup with cheese, comfort food, food photography",
    imgCover: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
    prepTime: 15,
    cookTime: 60,
    totalTime: 75,
    servings: 4,
    difficulty: "Intermediate",
    category: "Mediterranean",
    ratingsAverage: 4.7,
    ratingsQuantity: 267,
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated"
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg"
    },
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ]
  },
  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "chicken stir fry with vegetables, asian cuisine, food photography",
    imgCover: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop",
    prepTime: 15,
    cookTime: 15,
    totalTime: 30,
    servings: 4,
    difficulty: "Easy",
    category: "Asian",
    ratingsAverage: 4.5,
    ratingsQuantity: 324,
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated"
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles."
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbs: "18g",
      fat: "12g",
      fiber: "5g",
      sodium: "840mg"
    },
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch"
    ]
  },
  {
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    image: "lasagna bolognese layers, italian comfort food, food photography",
    imgCover: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=800&auto=format&fit=crop",
    prepTime: 30,
    cookTime: 90,
    totalTime: 120,
    servings: 4,
    difficulty: "Intermediate",
    category: "Italian",
    ratingsAverage: 4.9,
    ratingsQuantity: 478,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil"
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbs: "58g",
      fat: "28g",
      fiber: "6g",
      sodium: "920mg"
    },
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions"
    ]
  },
  {
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    image: "shrimp scampi with pasta, seafood, food photography",
    imgCover: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?q=80&w=800&auto=format&fit=crop",
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    servings: 2,
    difficulty: "Easy",
    category: "Seafood",
    ratingsAverage: 4.8,
    ratingsQuantity: 356,
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes"
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately."
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "36g",
      carbs: "54g",
      fat: "18g",
      fiber: "3g",
      sodium: "620mg"
    },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste"
    ]
  },
  {
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    image: "vegetable curry with rice, vegan food, food photography",
    imgCover: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop",
    prepTime: 20,
    cookTime: 30,
    totalTime: 50,
    servings: 4,
    difficulty: "Easy",
    category: "Asian",
    ratingsAverage: 4.6,
    ratingsQuantity: 289,
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach"
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbs: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg"
    },
    tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired"
    ]
  },
  {
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    image: "bbq pulled pork sandwich, american food, food photography",
    imgCover: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=800&auto=format&fit=crop",
    prepTime: 15,
    cookTime: 240,
    totalTime: 255,
    servings: 4,
    difficulty: "Easy",
    category: "American",
    ratingsAverage: 4.7,
    ratingsQuantity: 412,
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving"
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top."
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "48g",
      carbs: "52g",
      fat: "22g",
      fiber: "3g",
      sodium: "1180mg"
    },
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months"
    ]
  },
  {
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    image: "greek moussaka layers, mediterranean food, food photography",
    imgCover: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop",
    prepTime: 30,
    cookTime: 60,
    totalTime: 90,
    servings: 4,
    difficulty: "Intermediate",
    category: "Mediterranean",
    ratingsAverage: 4.8,
    ratingsQuantity: 234,
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil"
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving."
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "36g",
      carbs: "32g",
      fat: "32g",
      fiber: "8g",
      sodium: "820mg"
    },
    tips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving"
    ]
  },
  {
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    image: "teriyaki chicken rice bowl, japanese food, food photography",
    imgCover: "https://images.unsplash.com/photo-1546069901-eacef0df6022?q=80&w=800&auto=format&fit=crop",
    prepTime: 15,
    cookTime: 20,
    totalTime: 35,
    servings: 2,
    difficulty: "Easy",
    category: "Asian",
    ratingsAverage: 4.7,
    ratingsQuantity: 367,
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil"
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot."
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "42g",
      carbs: "58g",
      fat: "14g",
      fiber: "4g",
      sodium: "1240mg"
    },
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead"
    ]
  },
  {
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    image: "caprese sandwich with pesto, italian sandwich, food photography",
    imgCover: "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop",
    prepTime: 10,
    cookTime: 5,
    totalTime: 15,
    servings: 2,
    difficulty: "Easy",
    category: "Italian",
    ratingsAverage: 4.5,
    ratingsQuantity: 189,
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbs: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg"
    },
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich"
    ]
  },
  {
  name: "Mini Chocolate Mousse Cakes",
  description: "Elegant mini chocolate cakes with rich chocolate mousse and delicate dark chocolate decorations.",
  image: "mini chocolate mousse cakes, dark chocolate shards, elegant pastry photography",
  imgCover: "https://images.unsplash.com/photo-1702323213598-2b715d326919?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  prepTime: 25,
  cookTime: 20,
  totalTime: 45,
  servings: 4,
  difficulty: "Medium",
  category: "Dessert",
    ratingsQuantity: 189,
    ratingsAverage: 4.9,

  ingredients: [
    "200g dark chocolate",
    "1 cup heavy cream",
    "2 eggs",
    "1/2 cup sugar",
    "1/2 cup flour",
    "2 tbsp cocoa powder",
    "1 tsp vanilla extract",
    "Chocolate shavings for decoration"
  ],

  instructions: [
    "Melt the dark chocolate and let it cool slightly.",
    "Whip the heavy cream until soft peaks form.",
    "Beat the eggs and sugar until light and fluffy.",
    "Fold in the melted chocolate and whipped cream.",
    "Add the flour and cocoa powder and mix gently.",
    "Pour into small cake molds and bake until set.",
    "Let the cakes cool before decorating with chocolate shards.",
    "Refrigerate before serving."
  ],

  tips: [
    "Use high-quality dark chocolate for a richer flavor.",
    "Make sure the cakes are completely cool before decorating.",
    "Refrigerate before serving for the best texture."
  ],

  nutrition: {
    calories: "420 kcal",
    protein: "6g",
    carbs: "38g",
    fat: "28g",
    fiber: "3g",
    sodium: "85mg"
  }
  },
  {
  name: "Chocolate Tiramisu Layer Cake",
  description: "Soft layered cake filled with creamy mascarpone frosting and topped with cocoa powder and chocolate sticks.",
  image: "chocolate tiramisu layer cake, creamy layers, cocoa powder, chocolate sticks, professional food photography",
  imgCover: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  prepTime: 30,
  cookTime: 20,
  totalTime: 55,
  servings: 8,
  difficulty: "Intermediate",
  category: "Dessert",
  ratingsAverage: 4.9,
  ratingsQuantity: 142,

  ingredients: [
    "2 cups all-purpose flour",
    "3 eggs",
    "3/4 cup sugar",
    "1/2 cup milk",
    "1/2 cup melted butter",
    "2 tsp baking powder",
    "1 tsp vanilla extract",
    "1 cup mascarpone cheese",
    "1 cup heavy cream",
    "1/2 cup powdered sugar",
    "1 cup coffee",
    "Cocoa powder for decoration",
    "Chocolate sticks for decoration"
  ],

  instructions: [
    "Preheat the oven and prepare a cake pan.",
    "Mix flour, baking powder, and sugar in a bowl.",
    "Add eggs, milk, melted butter, and vanilla extract.",
    "Mix until the batter is smooth.",
    "Pour the batter into the cake pan and bake until fully cooked.",
    "Let the cake cool completely.",
    "Whip the heavy cream with powdered sugar.",
    "Fold in the mascarpone cheese until creamy.",
    "Cut the cake into layers and brush each layer with coffee.",
    "Spread the cream between the layers.",
    "Cover the cake with the remaining cream.",
    "Decorate with cocoa powder and chocolate sticks.",
    "Refrigerate before serving."
  ],

  nutrition: {
    calories: "450 kcal",
    protein: "7g",
    carbs: "48g",
    fat: "26g",
    fiber: "2g",
    sodium: "180mg"
  },

  tips: [
    "Let the cake cool completely before adding the cream.",
    "Use strong coffee for a richer tiramisu flavor.",
    "Refrigerate the cake before serving.",
    "Dust with cocoa powder just before serving."
  ]
},
{
  name: "Middle Eastern Stuffed Grape Leaves",
  description: "Tender grape leaves stuffed with seasoned rice, fresh herbs, and aromatic spices.",
  image: "middle eastern stuffed grape leaves, warak enab, fresh herbs, food photography",
  imgCover: "https://plus.unsplash.com/premium_photo-1676964403940-a301447aeb3f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  prepTime: "40",
  cookTime: "60",
  totalTime: 100,
  servings: "6",
  difficulty: "Intermediate",
  category: "Middle Eastern",
  ratingsAverage: 4.9,
  ratingsQuantity: 218,

  ingredients: [
    "40 grape leaves",
    "1 cup rice",
    "1 large onion, finely chopped",
    "2 tomatoes, finely chopped",
    "1/2 cup fresh parsley, chopped",
    "1/4 cup fresh mint, chopped",
    "1/4 cup fresh dill, chopped",
    "1/4 cup olive oil",
    "2 tbsp lemon juice",
    "1 tsp salt",
    "1/2 tsp black pepper",
    "1 tsp mixed spices",
    "2 cups vegetable broth"
  ],

  instructions: [
    "Wash the grape leaves thoroughly.",
    "Blanch fresh grape leaves briefly in boiling water until softened.",
    "Mix rice, onion, tomatoes, parsley, mint, dill, olive oil, lemon juice, and spices in a bowl.",
    "Place a small amount of filling in the center of each grape leaf.",
    "Fold the sides inward and roll tightly.",
    "Arrange the stuffed grape leaves in a cooking pot.",
    "Add vegetable broth until the rolls are nearly covered.",
    "Place a heatproof plate over the rolls to keep them in place.",
    "Cover and cook over low heat until the rice is tender.",
    "Allow to cool slightly and serve with lemon slices."
  ],

  nutrition: {
    calories: "210 kcal",
    protein: "4g",
    carbs: "32g",
    fat: "8g",
    fiber: "4g",
    sodium: "420mg"
  },

  tips: [
    "Do not overfill the grape leaves.",
    "Roll them tightly to prevent the filling from escaping.",
    "Use fresh lemon juice for a brighter flavor.",
    "Cook over low heat for tender grape leaves."
  ]
}

];

var lastIndex = -1;

function getRandomRecipeIndex() {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  while (randomIndex === lastIndex && recipes.length > 1) {
    randomIndex = Math.floor(Math.random() * recipes.length);
  }
  lastIndex = randomIndex;
  return randomIndex;
}

function getIngredients(ingredients) {
  var html = "";
  for (var i = 0; i < ingredients.length; i++) {
    html += `
      <li class="d-flex align-items-center mb-2">
        <span class="badge rounded-circle text-white me-3 p-2 d-flex align-items-center justify-content-center">${i + 1}</span>
        <span>${ingredients[i]}</span>
      </li>
    `;
  }
  return html;
}

function getInstructions(instructions) {
  var html = "";
  for (var i = 0; i < instructions.length; i++) {
    html += `
      <li class="d-flex align-items-center mb-3">
        <span class="badge rounded-4 text-white me-3 px-3 py-2 d-flex align-items-center justify-content-center">${i + 1}</span>
        <span>${instructions[i]}</span>
      </li>
    `;
  }
  return html;
}

function getTips(tips) {
  var html = "";
  for (var i = 0; i < tips.length; i++) {
    html += `
      <div class="d-flex align-items-center rounded-3 p-3 card-tips w-100">
        <span class="d-inline-flex align-items-center justify-content-center rounded-circle text-white me-3 true">
          <i class="fa-solid fa-check small"></i>
        </span>
        <span>${tips[i]}</span>
      </div>
    `;
  }
  return html;
}

function changeRecipes() {
  var index = getRandomRecipeIndex();
  var recipe = recipes[index];    

  var ingredientsResult = getIngredients(recipe.ingredients);
  var instructionsResult = getInstructions(recipe.instructions);
  var tipsResult = getTips(recipe.tips);

  var warningCard = "";
  if (recipe.totalTime > 45) {
    warningCard = `
      <div class="d-flex align-items-center rounded-3 p-3 card-error mb-3">
        <span class="d-inline-flex align-items-center justify-content-center me-3 error">
          <i class="fa-solid fa-triangle-exclamation fs-5"></i>
        </span>
        <div>
          <p class="error-title mb-1">Extended Preparation Time</p>
          <p class="error-desc mb-0">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
        </div>
      </div>
    `;
  }

  var cartona = `
    <div class="col-sm-12 col-lg-5 food-img position-relative">
      <img class="object-fit-cover w-100 h-100 d-block" src="${recipe.imgCover}" alt="${recipe.name}" />
      <span class="badge position-absolute bg-white py-2 px-3 rounded-5 d-flex align-items-center gap-2">
        <i class="fa fa-star text-warning pe-2"></i>
        <span class="rate">${recipe.ratingsAverage}</span>
        <span class="reviews"> (${recipe.ratingsQuantity} reviews)</span>
      </span>
      <div class="position-absolute d-flex gap-3 bg-white p-3 px-4 rounded-4 info justify-content-between align-items-center">
        <div class="left d-flex flex-column justify-content-center align-items-center">
          <i class="fa-regular fa-clock-four orange mb-1"></i>
          <span class="reviews mb-1">Prep Time</span>
          <span class="rate">${recipe.prepTime} min</span>
        </div>
        <div class="center d-flex flex-column justify-content-center align-items-center">
          <i class="fa fa-fire red mb-1"></i>
          <span class="reviews mb-1">Cook Time</span>
          <span class="rate">${recipe.cookTime} min</span>
        </div>
        <div class="right d-flex flex-column justify-content-center align-items-center">
          <i class="fa fa-user-group blue mb-1"></i>
          <span class="reviews mb-1">Servings</span>
          <span class="rate">${recipe.servings} people</span>
        </div>
      </div>
    </div>

    <div class="col-sm-12 col-lg-7 food-content py-4 px-5">
      <div>
        <span class="badge span-1 rounded-4 me-2 py-2 px-3">${recipe.difficulty}</span>
        <span class="badge span-2 rounded-4 me-2 py-2 px-3">${recipe.category}</span>
        <div class="header">
          <div class="h3 d-flex justify-content-between align-items-center flex-wrap">
            <h3 class="mt-2">${recipe.name}</h3>
            <div class="icon d-flex flex-nowrap gap-2">
              <i class="fa fa-bookmark rounded-3 p-3"></i>
              <i class="fa fa-search rounded-3 p-3"></i>
            </div>
          </div>
        </div>
        <p class="p-description">${recipe.description}</p>
        ${warningCard}
        <div class="card-info mb-4">
          <ul class="nav nav-tabs justify-content-between align-items-center mb-4 flex-nowrap" id="recipe-tab" role="tablist">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" id="ingredients-tab" data-bs-toggle="tab" data-bs-target="#ingredients-pane" type="button" role="tab" aria-controls="ingredients-pane" aria-selected="true">
                <i class="fa-solid fa-list-check me-2"></i>
                <span>Ingredients</span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="instructions-tab" data-bs-toggle="tab" data-bs-target="#instructions-pane" type="button" role="tab" aria-controls="instructions-pane" aria-selected="false">
                <i class="fa-solid fa-book-open me-2"></i>
                <span>Instructions</span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="nutrition-tab" data-bs-toggle="tab" data-bs-target="#nutrition-pane" type="button" role="tab" aria-controls="nutrition-pane" aria-selected="false">
                <i class="fa-solid fa-chart-pie me-2"></i>
                <span>Nutrition</span>
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="tips-tab" data-bs-toggle="tab" data-bs-target="#tips-pane" type="button" role="tab" aria-controls="tips-pane" aria-selected="false">
                <i class="fa-solid fa-lightbulb me-2"></i>
                <span>Chef's Tips</span>
              </button>
            </li>
          </ul>

          <div class="tab-content" id="recipe-tabContent">
            <div class="tab-pane fade show active" id="ingredients-pane" role="tabpanel" aria-labelledby="ingredients-tab" tabindex="0">
              <div class="ingredient rounded-4 p-3 w-100">
                <div class="content">
                  <ul class="list-unstyled mb-0">${ingredientsResult}</ul>
                </div>
              </div>
            </div>

            <div class="tab-pane fade" id="instructions-pane" role="tabpanel" aria-labelledby="instructions-tab" tabindex="0">
              <div class="instruction rounded-4 p-3">
                <div class="content">
                  <ul class="list-unstyled mb-0">${instructionsResult}</ul>
                </div>
              </div>
            </div>

            <div class="tab-pane fade" id="nutrition-pane" role="tabpanel" aria-labelledby="nutrition-tab" tabindex="0">
              <div class="nutrition rounded-4 p-3">
                <div class="content">
                  <div class="row g-3">
                    <div class="col-md-6 col-sm-12">
                      <div class="d-flex justify-content-between align-items-center rounded-3 p-3 info-card w-100">
                        <div class="d-flex align-items-center justify-content-between">
                          <span class="d-inline-flex align-items-center justify-content-center rounded-3 me-3 calories"><i class="fa-solid fa-fire"></i></span>
                          <span class="text-secondary">Calories</span>
                        </div>
                        <span class="num">${recipe.nutrition.calories}</span>
                      </div>
                    </div>
                    <div class="col-md-6 col-sm-12">
                      <div class="d-flex justify-content-between align-items-center rounded-3 p-3 info-card w-100">
                        <div class="d-flex align-items-center">
                          <span class="d-inline-flex align-items-center justify-content-center rounded-3 me-3 protein"><i class="fa-solid fa-dumbbell"></i></span>
                          <span class="text-secondary">Protein</span>
                        </div>
                        <span class="num">${recipe.nutrition.protein}</span>
                      </div>
                    </div>
                    <div class="col-md-6 col-sm-12">
                      <div class="d-flex justify-content-between align-items-center rounded-3 p-3 info-card w-100">
                        <div class="d-flex align-items-center">
                          <span class="d-inline-flex align-items-center justify-content-center rounded-3 me-3 carb"><i class="fa-solid fa-wheat-awn"></i></span>
                          <span class="text-secondary">Carbohydrates</span>
                        </div>
                        <span class="num">${recipe.nutrition.carbs}</span>
                      </div>
                    </div>
                    <div class="col-md-6 col-sm-12">
                      <div class="d-flex justify-content-between align-items-center rounded-3 p-3 info-card w-100">
                        <div class="d-flex align-items-center">
                          <span class="d-inline-flex align-items-center justify-content-center rounded-3 me-3 fat"><i class="fa-solid fa-droplet"></i></span>
                          <span class="text-secondary">Fat</span>
                        </div>
                        <span class="num">${recipe.nutrition.fat}</span>
                      </div>
                    </div>
                    <div class="col-md-6 col-sm-12">
                      <div class="d-flex justify-content-between align-items-center rounded-3 p-3 info-card w-100">
                        <div class="d-flex align-items-center">
                          <span class="d-inline-flex align-items-center justify-content-center rounded-3 me-3 fiber"><i class="fa-solid fa-seedling"></i></span>
                          <span class="text-secondary">Fiber</span>
                        </div>
                        <span class="num">${recipe.nutrition.fiber}</span>
                      </div>
                    </div>
                    <div class="col-md-6 col-sm-12">
                      <div class="d-flex justify-content-between align-items-center rounded-3 p-3 info-card w-100">
                        <div class="d-flex align-items-center">
                          <span class="d-inline-flex align-items-center justify-content-center rounded-3 me-3 sodium"><i class="fa-solid fa-cube"></i></span>
                          <span class="text-secondary">Sodium</span>
                        </div>
                        <span class="num">${recipe.nutrition.sodium}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="tab-pane fade" id="tips-pane" role="tabpanel" aria-labelledby="tips-tab" tabindex="0">
              <div class="tips rounded-4 p-3">
                <div class="content">
                  <div class="d-flex flex-column gap-3">${tipsResult}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button type="button" onclick="changeRecipes()" class="btn repeat-btn text-white border-0 py-3 px-4 rounded-4">
          <i class="fa fa-repeat"></i>
          Try Another Recipe
        </button>
      </div>
    </div>
  `;

  document.getElementById("recipeData").innerHTML = cartona;
}

changeRecipes();