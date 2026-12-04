// =====================================================
// Meals data: each meal is an OBJECT, all meals are in an ARRAY.
// ملحوظة: مسارات الصور مش هنا — هي في index.html (جوا #mealImages)
// وبنربطها بالوجبة عن طريق الـ id.
// =====================================================
const meals = [
  {
    id: "quinoa-bowl",
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    level: "Easy",
    cuisine: "Mediterranean",
    rating: 4.5,
    reviews: 156,
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    ingredients: [
      "1 cup quinoa", "Cherry tomatoes, halved", "Cucumber, diced", "Red onion, sliced",
      "Kalamata olives", "Feta cheese, crumbled", "Fresh parsley", "Tahini dressing"
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta and parsley, then drizzle with tahini dressing."
    ],
    nutrition: { calories: "420 kcal", protein: "14g", carbs: "52g", fat: "18g", fiber: "8g", sodium: "620mg" },
    tips: [
      "Rinse quinoa well to remove the bitter coating",
      "Toast the quinoa in a dry pan for a nuttier flavor",
      "Add grilled chicken or falafel for extra protein",
      "Keep the dressing separate if you're meal prepping"
    ]
  },
  {
    id: "pad-thai",
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    level: "Intermediate",
    cuisine: "Asian",
    rating: 4.8,
    reviews: 445,
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "200g rice noodles", "250g shrimp, peeled", "2 eggs", "1 cup bean sprouts",
      "3 tablespoons tamarind paste", "2 tablespoons fish sauce", "2 tablespoons palm sugar",
      "1/4 cup crushed peanuts", "Lime wedges"
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts and a lime wedge."
    ],
    nutrition: { calories: "580 kcal", protein: "28g", carbs: "72g", fat: "18g", fiber: "5g", sodium: "1450mg" },
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook"
    ]
  },
  {
    id: "teriyaki-bowl",
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    level: "Easy",
    cuisine: "Asian",
    rating: 4.7,
    reviews: 367,
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    ingredients: [
      "400g chicken thighs, sliced", "1/2 cup teriyaki sauce", "2 cups cooked rice",
      "1 broccoli head, florets", "1 carrot, julienned", "Sesame seeds",
      "Green onions, sliced", "1 tablespoon sesame oil"
    ],
    instructions: [
      "Heat sesame oil in a large pan over medium-high heat.",
      "Cook chicken slices until golden brown, about 6-7 minutes.",
      "Pour in teriyaki sauce and simmer until it thickens and coats the chicken.",
      "Steam broccoli and carrot until tender but still crisp.",
      "Divide rice between bowls and top with chicken and vegetables.",
      "Garnish with sesame seeds and green onions."
    ],
    nutrition: { calories: "540 kcal", protein: "42g", carbs: "58g", fat: "14g", fiber: "4g", sodium: "1240mg" },
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead"
    ]
  },
  {
    id: "shrimp-scampi",
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    level: "Easy",
    cuisine: "Seafood",
    rating: 4.8,
    reviews: 356,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "400g large shrimp, peeled", "300g linguine pasta", "6 cloves garlic, minced",
      "1/2 cup white wine", "4 tablespoons butter", "2 tablespoons olive oil",
      "Fresh parsley, chopped", "Lemon juice and zest", "Red pepper flakes"
    ],
    instructions: [
      "Cook linguine in salted boiling water until al dente. Drain and set aside.",
      "Heat olive oil and 2 tablespoons butter in a large skillet over medium heat.",
      "Add garlic and red pepper flakes, cook for 30 seconds until fragrant.",
      "Add shrimp and cook 2 minutes per side until pink.",
      "Pour in white wine and lemon juice. Simmer for 2 minutes.",
      "Toss in pasta, remaining butter, parsley, and lemon zest. Serve hot."
    ],
    nutrition: { calories: "610 kcal", protein: "36g", carbs: "64g", fat: "22g", fiber: "3g", sodium: "780mg" },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste"
    ]
  },
  {
    id: "veg-curry",
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    level: "Easy",
    cuisine: "Asian",
    rating: 4.6,
    reviews: 289,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "2 potatoes, cubed", "1 cauliflower, florets", "2 carrots, sliced", "1 can chickpeas",
      "400ml coconut milk", "3 tablespoons curry powder", "1 onion, diced",
      "3 cloves garlic, minced", "Fresh spinach"
    ],
    instructions: [
      "Sauté onion and garlic in oil until soft and golden.",
      "Add curry powder and stir for 1 minute until fragrant.",
      "Add potatoes, carrots, and cauliflower. Stir to coat with spices.",
      "Pour in coconut milk and chickpeas. Simmer for 20 minutes until vegetables are tender.",
      "Stir in spinach and cook until wilted.",
      "Serve hot with rice or naan bread."
    ],
    nutrition: { calories: "380 kcal", protein: "12g", carbs: "46g", fat: "17g", fiber: "11g", sodium: "540mg" },
    tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired"
    ]
  },
  {
    id: "beef-tacos",
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    level: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 278,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef", "8 taco shells", "1 onion, diced", "2 tablespoons taco seasoning",
      "Shredded lettuce", "Diced tomatoes", "Shredded cheddar cheese", "Sour cream", "Salsa"
    ],
    instructions: [
      "Brown the ground beef in a large skillet over medium heat. Drain excess fat.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."
    ],
    nutrition: { calories: "480 kcal", protein: "30g", carbs: "34g", fat: "24g", fiber: "4g", sodium: "960mg" },
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option"
    ]
  },
  {
    id: "margherita",
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    level: "Intermediate",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 512,
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    ingredients: [
      "300g pizza dough", "200g crushed tomatoes", "200g fresh mozzarella", "Fresh basil leaves",
      "2 tablespoons olive oil", "2 cloves garlic", "Salt and pepper", "Flour for dusting"
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until the crust is golden. Top with fresh basil."
    ],
    nutrition: { calories: "650 kcal", protein: "28g", carbs: "82g", fat: "24g", fiber: "5g", sodium: "1100mg" },
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture"
    ]
  },
  {
    id: "carbonara",
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    level: "Easy",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti", "150g pancetta, diced", "3 large eggs", "100g Pecorino Romano, grated",
      "50g Parmesan, grated", "Freshly ground black pepper", "Salt for pasta water"
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"
    ],
    nutrition: { calories: "720 kcal", protein: "32g", carbs: "78g", fat: "30g", fiber: "4g", sodium: "980mg" },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only"
    ]
  },
  {
    id: "moussaka",
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    level: "Intermediate",
    cuisine: "Mediterranean",
    rating: 4.8,
    reviews: 234,
    prepTime: 30,
    cookTime: 60,
    servings: 4,
    ingredients: [
      "3 large eggplants, sliced", "500g ground lamb", "400g canned tomatoes", "1 onion, diced",
      "3 cloves garlic, minced", "500ml béchamel sauce", "100g parmesan cheese",
      "Cinnamon and oregano", "Olive oil"
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving."
    ],
    nutrition: { calories: "590 kcal", protein: "34g", carbs: "28g", fat: "38g", fiber: "9g", sodium: "820mg" },
    tips: [
      "Salting eggplant removes bitterness and excess water",
      "Let the moussaka rest so the layers set properly",
      "Add a pinch of nutmeg to the béchamel",
      "Make it a day ahead - the flavors improve overnight"
    ]
  },
  {
    id: "beef-burger",
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    level: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 421,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese", "Lettuce leaves",
      "Tomato slices", "Red onion, sliced", "Pickles", "Burger sauce or condiments"
    ],
    instructions: [
      "Divide beef into 4 equal portions and shape into patties slightly wider than the buns.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    nutrition: { calories: "680 kcal", protein: "38g", carbs: "40g", fat: "40g", fiber: "3g", sodium: "910mg" },
    tips: [
      "Don't press down on patties while cooking",
      "Make a small dimple in the center so patties stay flat",
      "Keep the meat cold until it hits the grill",
      "Let the burger rest 2 minutes before serving"
    ]
  },
  {
    id: "lasagna",
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    level: "Intermediate",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 478,
    prepTime: 30,
    cookTime: 90,
    servings: 4,
    ingredients: [
      "500g ground beef", "12 lasagna sheets", "400g canned tomatoes", "1 onion, diced",
      "2 carrots, diced", "500ml béchamel sauce", "200g mozzarella, grated",
      "80g parmesan, grated"
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
    ],
    nutrition: { calories: "710 kcal", protein: "40g", carbs: "62g", fat: "33g", fiber: "6g", sodium: "1050mg" },
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions"
    ]
  }
];

// =====================================================
// Read image paths from the HTML (#mealImages)
// =====================================================
const imagePaths = {};
document.querySelectorAll("#mealImages img").forEach(function (img) {
  imagePaths[img.dataset.meal] = img.getAttribute("src");
});

// =====================================================
// Read icon paths from the HTML (#iconPaths)
// =====================================================
const iconPaths = {};
document.querySelectorAll("#iconPaths img").forEach(function (img) {
  iconPaths[img.dataset.icon] = img.getAttribute("src");
});
function iconImg(key, cls) {
  return '<img class="' + cls + '" src="' + (iconPaths[key] || "") + '" alt="" />';
}

// =====================================================
// Elements
// =====================================================
const el = {
  image: document.getElementById("mealImage"),
  rating: document.getElementById("mealRating"),
  reviews: document.getElementById("mealReviews"),
  prep: document.getElementById("prepTime"),
  cook: document.getElementById("cookTime"),
  servings: document.getElementById("servings"),
  level: document.getElementById("mealLevel"),
  cuisine: document.getElementById("mealCuisine"),
  title: document.getElementById("mealTitle"),
  desc: document.getElementById("mealDesc"),
  warning: document.getElementById("warning"),
  panel: document.getElementById("tabPanel"),
  tabs: document.querySelectorAll(".tab"),
  tryBtn: document.getElementById("tryBtn"),
  saveBtn: document.getElementById("saveBtn"),
  shareBtn: document.getElementById("shareBtn"),
  headerSave: document.getElementById("headerSave"),
  body: document.getElementById("recipeBody"),
  toast: document.getElementById("toast")
};

let currentMeal = null;
let currentTab = "ingredients";
const savedMeals = new Set();

// =====================================================
// Functions
// =====================================================
function getRandomMeal() {
  let next;
  do {
    next = meals[Math.floor(Math.random() * meals.length)];
  } while (next === currentMeal && meals.length > 1);
  return next;
}

function renderTab(tab) {
  currentTab = tab;
  el.tabs.forEach(function (t) {
    t.classList.toggle("active", t.dataset.tab === tab);
  });

  const m = currentMeal;
  let html = "";

  if (tab === "ingredients") {
    html = '<ul class="ing-list">' + m.ingredients.map(function (item, i) {
      return '<li><span class="num-sm">' + (i + 1) + "</span>" + item + "</li>";
    }).join("") + "</ul>";
  } else if (tab === "instructions") {
    html = '<ol class="steps">' + m.instructions.map(function (step, i) {
      return '<li><span class="num-lg">' + (i + 1) + "</span><span>" + step + "</span></li>";
    }).join("") + "</ol>";
  } else if (tab === "nutrition") {
    const n = m.nutrition;
    const rows = [
      ["Calories", n.calories, "calories", "ico-cal"],
      ["Protein", n.protein, "protein", "ico-pro"],
      ["Carbohydrates", n.carbs, "carbs", "ico-carb"],
      ["Fat", n.fat, "fat", "ico-fat"],
      ["Fiber", n.fiber, "fiber", "ico-fib"],
      ["Sodium", n.sodium, "sodium", "ico-sod"]
    ];
    html = '<div class="nutri-grid">' + rows.map(function (r) {
      return '<div class="nutri-item"><span class="nutri-ico ' + r[3] + '">' + iconImg(r[2], "ico") + '</span>' +
             '<span class="nutri-name">' + r[0] + '</span><span class="nutri-val">' + r[1] + "</span></div>";
    }).join("") + "</div>";
  } else if (tab === "tips") {
    html = '<ul class="tips">' + m.tips.map(function (tip) {
      return '<li>' + iconImg("tip", "ico") + "<span>" + tip + "</span></li>";
    }).join("") + "</ul>";
  }

  el.panel.innerHTML = html;
  el.panel.scrollTop = 0;
}

function updateSaveState() {
  const saved = savedMeals.has(currentMeal.id);
  el.saveBtn.classList.toggle("saved", saved);
  el.headerSave.classList.toggle("saved", saved);
  // swap to the "filled" icon if a data-saved-src path exists in the HTML
  [el.saveBtn, el.headerSave].forEach(function (btn) {
    const img = btn.querySelector("img");
    if (!img) return;
    if (!img.dataset.defaultSrc) img.dataset.defaultSrc = img.getAttribute("src");
    img.setAttribute("src", saved && img.dataset.savedSrc ? img.dataset.savedSrc : img.dataset.defaultSrc);
  });
}

function showMeal(meal) {
  currentMeal = meal;

  // image path comes from the HTML
  el.image.classList.add("fade");
  setTimeout(function () {
    el.image.src = imagePaths[meal.id] || "";
    el.image.alt = meal.name;
    el.image.classList.remove("fade");
  }, 180);

  el.rating.textContent = meal.rating.toFixed(1);
  el.reviews.textContent = "(" + meal.reviews + " reviews)";
  el.prep.textContent = meal.prepTime + " min";
  el.cook.textContent = meal.cookTime + " min";
  el.servings.textContent = meal.servings + " people";
  el.level.textContent = meal.level;
  el.cuisine.textContent = meal.cuisine;
  el.title.textContent = meal.name;
  el.desc.textContent = meal.description;

  // warning when total time is more than 45 minutes
  el.warning.classList.toggle("show", meal.prepTime + meal.cookTime > 45);

  renderTab(currentTab);
  updateSaveState();
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add("show");
  setTimeout(function () { el.toast.classList.remove("show"); }, 1800);
}

// =====================================================
// Events
// =====================================================
el.tabs.forEach(function (t) {
  t.addEventListener("click", function () { renderTab(t.dataset.tab); });
});

el.tryBtn.addEventListener("click", function () {
  el.tryBtn.classList.remove("spin");
  void el.tryBtn.offsetWidth;
  el.tryBtn.classList.add("spin");

  // remember where the button is on screen
  const before = el.tryBtn.getBoundingClientRect().top;

  showMeal(getRandomMeal());

  // the new meal may be taller/shorter (e.g. the warning box), so
  // scroll back by the difference to keep the button under the mouse
  const diff = el.tryBtn.getBoundingClientRect().top - before;
  if (diff) {
    const maxInner = el.body.scrollHeight - el.body.clientHeight;
    const inner = Math.max(0, Math.min(maxInner, el.body.scrollTop + diff));
    const used = inner - el.body.scrollTop;
    el.body.scrollTop = inner;
    const rest = diff - used;
    if (rest) window.scrollBy(0, rest);
  }
});

function toggleSave() {
  if (savedMeals.has(currentMeal.id)) {
    savedMeals.delete(currentMeal.id);
    showToast("Removed from saved recipes");
  } else {
    savedMeals.add(currentMeal.id);
    showToast("Recipe saved!");
  }
  updateSaveState();
}
el.saveBtn.addEventListener("click", toggleSave);
el.headerSave.addEventListener("click", toggleSave);

el.shareBtn.addEventListener("click", function () {
  const text = "Tonight's dinner: " + currentMeal.name + " - " + currentMeal.description;
  if (navigator.share) {
    navigator.share({ title: currentMeal.name, text: text }).catch(function () {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function () { showToast("Recipe copied to clipboard"); });
  }
});

// Start with a random meal
showMeal(getRandomMeal());
