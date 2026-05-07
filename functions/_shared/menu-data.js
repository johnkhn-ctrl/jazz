export const menu = {
  "restaurant": {
    "name": {
      "en": "Jazz Pizza",
      "ar": "جاز بيتزا"
    },
    "tagline": {
      "en": "Pizzas, burgers, wraps, fries, and combos — all in one smooth table-side ordering experience.",
      "ar": "بيتزا وبرغر ولفائف وبطاطا وكومبوهات — كلها في تجربة طلب سلسة من الطاولة."
    },
    "currency": "USD",
    "serviceFee": 0,
    "taxRate": 0,
    "contacts": {
      "phones": [
        "+961 4 544 990",
        "+961 81 494 794"
      ],
      "address": {
        "en": "Dbayeh, near Al Saoud Church",
        "ar": "ضبية، قرب كنيسة آل سعود"
      },
      "website": "jazzpizza.lb"
    }
  },
  "categories": [
    {
      "id": "popular",
      "name": {
        "en": "Popular",
        "ar": "الأكثر طلباً"
      },
      "icon": "★"
    },
    {
      "id": "starters",
      "name": {
        "en": "Starters",
        "ar": "المقبلات"
      },
      "icon": "🍗"
    },
    {
      "id": "potato-box",
      "name": {
        "en": "Potato Box",
        "ar": "صناديق البطاطا"
      },
      "icon": "🍟"
    },
    {
      "id": "pizza",
      "name": {
        "en": "Pizza",
        "ar": "البيتزا"
      },
      "icon": "🍕"
    },
    {
      "id": "salads",
      "name": {
        "en": "Salads",
        "ar": "السلطات"
      },
      "icon": "🥗"
    },
    {
      "id": "burgers",
      "name": {
        "en": "Burgers",
        "ar": "البرغر"
      },
      "icon": "🍔"
    },
    {
      "id": "platters",
      "name": {
        "en": "Platters",
        "ar": "البلاترز"
      },
      "icon": "🍽️"
    },
    {
      "id": "sub-sandwich",
      "name": {
        "en": "Sub Sandwich",
        "ar": "ساندويتش ساب"
      },
      "icon": "🥖"
    },
    {
      "id": "go-combo",
      "name": {
        "en": "Go Combo",
        "ar": "جو كومبو"
      },
      "icon": "🥤"
    },
    {
      "id": "main-course",
      "name": {
        "en": "Main Course",
        "ar": "الطبق الرئيسي"
      },
      "icon": "🥩"
    },
    {
      "id": "wrap-sandwich",
      "name": {
        "en": "Wrap Sandwich",
        "ar": "ساندويتش راب"
      },
      "icon": "🌯"
    },
    {
      "id": "beverage",
      "name": {
        "en": "Beverage",
        "ar": "المشروبات"
      },
      "icon": "☕"
    }
  ],
  "items": [
    {
      "id": "chicken-tenders",
      "category": "starters",
      "name": {
        "en": "Chicken Tenders (4pcs)",
        "ar": "قطع دجاج كرسبي (4 قطع)"
      },
      "description": {
        "en": "Crispy chicken tenders.",
        "ar": "قطع دجاج مقرمشة."
      },
      "price": 5.0,
      "prepTime": "10 min",
      "badges": {
        "en": [
          "Crispy"
        ],
        "ar": [
          "مقرمش"
        ]
      },
      "image": "/assets/starters-platter.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "chicken-nuggets",
      "category": "starters",
      "name": {
        "en": "Nuggets Chicken (4pcs)",
        "ar": "ناغتس دجاج (4 قطع)"
      },
      "description": {
        "en": "Breaded chicken nuggets.",
        "ar": "ناجتس دجاج مغطاة بالبقسماط."
      },
      "price": 4.0,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Kids favorite"
        ],
        "ar": [
          "مفضل للأطفال"
        ]
      },
      "image": "/assets/starters-platter.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "cheese-rolls",
      "category": "starters",
      "name": {
        "en": "Cheese Rolls (4pcs)",
        "ar": "رولات جبنة (4 قطع)"
      },
      "description": {
        "en": "Crispy rolls stuffed with cheese.",
        "ar": "رولات مقرمشة محشوة بالجبنة."
      },
      "price": 4.0,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Cheesy"
        ],
        "ar": [
          "جبنة"
        ]
      },
      "image": "/assets/starters-platter.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "mozzarella-sticks",
      "category": "starters",
      "name": {
        "en": "Mozzarella Sticks (4pcs)",
        "ar": "أصابع موزاريلا (4 قطع)"
      },
      "description": {
        "en": "Golden mozzarella sticks.",
        "ar": "أصابع موزاريلا ذهبية."
      },
      "price": 4.0,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Cheesy"
        ],
        "ar": [
          "جبنة"
        ]
      },
      "image": "/assets/starters-platter.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "nachos",
      "category": "starters",
      "name": {
        "en": "Nachos",
        "ar": "ناتشوز"
      },
      "description": {
        "en": "Nachos with melted cheese.",
        "ar": "ناتشوز مع جبنة ذائبة."
      },
      "price": 5.0,
      "prepTime": "8 min",
      "badges": {
        "en": [
          "Shareable"
        ],
        "ar": [
          "للمشاركة"
        ]
      },
      "image": "/assets/starters-platter.png",
      "options": [
        {
          "id": "extras",
          "type": "multi",
          "name": {
            "en": "Add-ons",
            "ar": "إضافات"
          },
          "choices": [
            {
              "id": "jalapeno",
              "name": {
                "en": "Jalapeños",
                "ar": "هالبينو"
              },
              "price": 0.5
            },
            {
              "id": "extra-cheese",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "garlic-bread-cheese",
      "category": "starters",
      "name": {
        "en": "Garlic Bread with Cheese (4pcs)",
        "ar": "خبز بالثوم والجبنة (4 قطع)"
      },
      "description": {
        "en": "Garlic bread topped with cheese.",
        "ar": "خبز بالثوم مغطى بالجبنة."
      },
      "price": 3.5,
      "prepTime": "7 min",
      "badges": {
        "en": [
          "Baked"
        ],
        "ar": [
          "مخبوز"
        ]
      },
      "image": "/assets/starters-platter.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "garlic-bread-ham",
      "category": "starters",
      "name": {
        "en": "Garlic Bread with Cheese & Ham (4pcs)",
        "ar": "خبز بالثوم والجبنة والهم (4 قطع)"
      },
      "description": {
        "en": "Garlic bread with cheese and ham.",
        "ar": "خبز بالثوم مع جبنة وهم."
      },
      "price": 4.0,
      "prepTime": "7 min",
      "badges": {
        "en": [
          "Baked"
        ],
        "ar": [
          "مخبوز"
        ]
      },
      "image": "/assets/starters-platter.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "garlic-bread-pepperoni",
      "category": "starters",
      "name": {
        "en": "Garlic Bread with Cheese & Pepperoni (4pcs)",
        "ar": "خبز بالثوم والجبنة والبيبروني (4 قطع)"
      },
      "description": {
        "en": "Garlic bread with cheese and pepperoni.",
        "ar": "خبز بالثوم مع جبنة وبيبروني."
      },
      "price": 4.0,
      "prepTime": "7 min",
      "badges": {
        "en": [
          "Baked"
        ],
        "ar": [
          "مخبوز"
        ]
      },
      "image": "/assets/starters-platter.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "jazz-combo",
      "category": "starters",
      "name": {
        "en": "Jazz Combo",
        "ar": "جاز كومبو"
      },
      "description": {
        "en": "Mozzarella sticks, chicken tenders, curly fries, and garlic bread.",
        "ar": "موزاريلا ستيكس، تشيكن تندرز، بطاطا لولبية، وخبز بالثوم."
      },
      "price": 12.0,
      "prepTime": "14 min",
      "badges": {
        "en": [
          "Best seller",
          "Shareable"
        ],
        "ar": [
          "الأكثر مبيعاً",
          "للمشاركة"
        ]
      },
      "image": "/assets/starters-platter.png",
      "options": [
        {
          "id": "dip",
          "type": "single",
          "required": true,
          "name": {
            "en": "Combo dip",
            "ar": "صوص الكومبو"
          },
          "choices": [
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "mix",
              "name": {
                "en": "Mix of both",
                "ar": "الاثنان معاً"
              },
              "price": 1.0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "french-fries",
      "category": "potato-box",
      "name": {
        "en": "French Fries",
        "ar": "بطاطا مقلية"
      },
      "description": {
        "en": "Classic straight-cut fries.",
        "ar": "بطاطا مقلية كلاسيكية."
      },
      "price": 3.0,
      "prepTime": "8 min",
      "badges": {
        "en": [
          "Snack"
        ],
        "ar": [
          "سناك"
        ]
      },
      "image": "/assets/potato-boxes.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "wedges",
      "category": "potato-box",
      "name": {
        "en": "Wedges",
        "ar": "ودجز"
      },
      "description": {
        "en": "Seasoned potato wedges.",
        "ar": "قطع بطاطا ودجز متبلة."
      },
      "price": 4.5,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Snack"
        ],
        "ar": [
          "سناك"
        ]
      },
      "image": "/assets/potato-boxes.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "curly-fries",
      "category": "potato-box",
      "name": {
        "en": "Curly Fries",
        "ar": "بطاطا لولبية"
      },
      "description": {
        "en": "Seasoned curly fries.",
        "ar": "بطاطا لولبية متبلة."
      },
      "price": 5.0,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Crispy"
        ],
        "ar": [
          "مقرمش"
        ]
      },
      "image": "/assets/potato-boxes.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "none",
              "name": {
                "en": "No dip",
                "ar": "بدون صوص"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            },
            {
              "id": "garlic-mayo",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز بالثوم"
              },
              "price": 0
            },
            {
              "id": "marinara",
              "name": {
                "en": "Marinara",
                "ar": "مارينارا"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "saxo-box",
      "category": "potato-box",
      "name": {
        "en": "Saxo Box",
        "ar": "ساكسو بوكس"
      },
      "description": {
        "en": "Fries, mozzarella, cheddar, edam, and oregano.",
        "ar": "بطاطا مع موزاريلا وشيدر وإيدام وأوريغانو."
      },
      "price": 4.5,
      "prepTime": "10 min",
      "badges": {
        "en": [
          "Cheesy"
        ],
        "ar": [
          "جبنة"
        ]
      },
      "image": "/assets/potato-boxes.png",
      "options": [
        {
          "id": "extras",
          "type": "multi",
          "name": {
            "en": "Extras",
            "ar": "إضافات"
          },
          "choices": [
            {
              "id": "pepperoni",
              "name": {
                "en": "Pepperoni",
                "ar": "بيبروني"
              },
              "price": 1.0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ sauce",
                "ar": "صوص باربكيو"
              },
              "price": 0.5
            }
          ]
        }
      ]
    },
    {
      "id": "drum-box",
      "category": "potato-box",
      "name": {
        "en": "Drum Box",
        "ar": "درم بوكس"
      },
      "description": {
        "en": "Fries, pepperoni, cheddar, edam, and oregano.",
        "ar": "بطاطا مع بيبروني وشيدر وإيدام وأوريغانو."
      },
      "price": 5.0,
      "prepTime": "10 min",
      "badges": {
        "en": [
          "Loaded"
        ],
        "ar": [
          "غني"
        ]
      },
      "image": "/assets/potato-boxes.png",
      "options": [
        {
          "id": "extras",
          "type": "multi",
          "name": {
            "en": "Extras",
            "ar": "إضافات"
          },
          "choices": [
            {
              "id": "mozzarella",
              "name": {
                "en": "Mozzarella",
                "ar": "موزاريلا"
              },
              "price": 1.0
            },
            {
              "id": "jalapeno",
              "name": {
                "en": "Jalapeños",
                "ar": "هالبينو"
              },
              "price": 0.5
            }
          ]
        }
      ]
    },
    {
      "id": "jazz-box",
      "category": "potato-box",
      "name": {
        "en": "Jazz Box",
        "ar": "جاز بوكس"
      },
      "description": {
        "en": "Fries topped with chicken, mozzarella, cheddar, edam, chips, and BBQ sauce.",
        "ar": "بطاطا مع دجاج وموزاريلا وشيدر وإيدام وشيبس وصوص باربكيو."
      },
      "price": 6.0,
      "prepTime": "11 min",
      "badges": {
        "en": [
          "Loaded",
          "Best seller"
        ],
        "ar": [
          "غني",
          "الأكثر مبيعاً"
        ]
      },
      "image": "/assets/potato-boxes.png",
      "options": [
        {
          "id": "extras",
          "type": "multi",
          "name": {
            "en": "Extras",
            "ar": "إضافات"
          },
          "choices": [
            {
              "id": "extra-bbq",
              "name": {
                "en": "Extra BBQ",
                "ar": "باربكيو إضافي"
              },
              "price": 0.5
            },
            {
              "id": "extra-chicken",
              "name": {
                "en": "Extra chicken",
                "ar": "دجاج إضافي"
              },
              "price": 1.5
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "piano-box",
      "category": "potato-box",
      "name": {
        "en": "Piano Box",
        "ar": "بيانو بوكس"
      },
      "description": {
        "en": "Wedges with crispy chicken dipped in BBQ and garlic mayo.",
        "ar": "ودجز مع دجاج كرسبي مغطى بباربكيو ومايونيز الثوم."
      },
      "price": 6.0,
      "prepTime": "11 min",
      "badges": {
        "en": [
          "Loaded"
        ],
        "ar": [
          "غني"
        ]
      },
      "image": "/assets/potato-boxes.png",
      "options": [
        {
          "id": "extras",
          "type": "multi",
          "name": {
            "en": "Extras",
            "ar": "إضافات"
          },
          "choices": [
            {
              "id": "extra-garlic",
              "name": {
                "en": "Extra garlic mayo",
                "ar": "مايونيز ثوم إضافي"
              },
              "price": 0.5
            },
            {
              "id": "extra-bbq",
              "name": {
                "en": "Extra BBQ",
                "ar": "باربكيو إضافي"
              },
              "price": 0.5
            }
          ]
        }
      ]
    },
    {
      "id": "margherita",
      "category": "pizza",
      "name": {
        "en": "Margherita",
        "ar": "مارغريتا"
      },
      "description": {
        "en": "Tomato sauce, cheese, oregano.",
        "ar": "صلصة طماطم، جبنة، أوريغانو."
      },
      "price": 5.5,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Classic"
        ],
        "ar": [
          "كلاسيك"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 2.5
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 7.5
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "pepperoni-pizza",
      "category": "pizza",
      "name": {
        "en": "Pepperoni Pizza",
        "ar": "بيتزا بيبروني"
      },
      "description": {
        "en": "Tomato sauce, cheese, pepperoni, oregano.",
        "ar": "صلصة طماطم، جبنة، بيبروني، أوريغانو."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Classic"
        ],
        "ar": [
          "كلاسيك"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "basic-pizza",
      "category": "pizza",
      "name": {
        "en": "Basic Pizza",
        "ar": "بيتزا بيسك"
      },
      "description": {
        "en": "Tomato sauce, cheese, ham, mushroom, black olives, oregano.",
        "ar": "صلصة طماطم، جبنة، هم، فطر، زيتون أسود، أوريغانو."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "House"
        ],
        "ar": [
          "خاص"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "hawaiian-pizza",
      "category": "pizza",
      "name": {
        "en": "Hawaiian Pizza",
        "ar": "بيتزا هاواي"
      },
      "description": {
        "en": "Tomato sauce, cheese, ham, pineapple, oregano.",
        "ar": "صلصة طماطم، جبنة، هم، أناناس، أوريغانو."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Sweet-savory"
        ],
        "ar": [
          "حلو ومالح"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "mexico-pizza",
      "category": "pizza",
      "name": {
        "en": "Mexico Pizza",
        "ar": "بيتزا مكسيكو"
      },
      "description": {
        "en": "Tomato sauce or barbecue sauce, cheese, chicken, green pepper, mushroom, garlic, oregano. Spicy on request.",
        "ar": "صلصة طماطم أو باربكيو، جبنة، دجاج، فليفلة خضراء، فطر، ثوم، أوريغانو. حارة عند الطلب."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Spicy option"
        ],
        "ar": [
          "خيار حار"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce base",
            "ar": "قاعدة الصوص"
          },
          "choices": [
            {
              "id": "tomato",
              "name": {
                "en": "Tomato sauce",
                "ar": "صلصة طماطم"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "Barbecue sauce",
                "ar": "صلصة باربكيو"
              },
              "price": 0
            }
          ]
        },
        {
          "id": "spicy",
          "type": "single",
          "required": true,
          "name": {
            "en": "Spice level",
            "ar": "درجة الحراوة"
          },
          "choices": [
            {
              "id": "normal",
              "name": {
                "en": "Normal",
                "ar": "عادي"
              },
              "price": 0
            },
            {
              "id": "spicy",
              "name": {
                "en": "Spicy",
                "ar": "حار"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "tuna-pizza",
      "category": "pizza",
      "name": {
        "en": "Tuna Pizza",
        "ar": "بيتزا تونة"
      },
      "description": {
        "en": "Tomato sauce, cheese, tuna, corn, onions, oregano.",
        "ar": "صلصة طماطم، جبنة، تونة، ذرة، بصل، أوريغانو."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Seafood"
        ],
        "ar": [
          "مأكولات بحرية"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "sea-food-pizza",
      "category": "pizza",
      "name": {
        "en": "Sea Food",
        "ar": "سي فود"
      },
      "description": {
        "en": "Tomato sauce, cheese, tuna, shrimps, anchovies, oysters, oregano.",
        "ar": "صلصة طماطم، جبنة، تونة، روبيان، أنشوفة، محار، أوريغانو."
      },
      "price": 8.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Premium seafood"
        ],
        "ar": [
          "مأكولات بحرية فاخرة"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 4.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 10.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "jazz-pizza",
      "category": "pizza",
      "name": {
        "en": "Jazz Pizza",
        "ar": "جاز بيتزا"
      },
      "description": {
        "en": "Tomato sauce, cheese, ham, sticks chips, mushroom, pepperoni, black olives, oregano.",
        "ar": "صلصة طماطم، جبنة، هم، ستكس شيبس، فطر، بيبروني، زيتون أسود، أوريغانو."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Signature"
        ],
        "ar": [
          "سيغنتشر"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "veggie-pizza",
      "category": "pizza",
      "name": {
        "en": "Veggie Pizza",
        "ar": "فيجي بيتزا"
      },
      "description": {
        "en": "Tomato sauce, cheese, mushroom, onion, green pepper, black olives, corn, garlic, oregano.",
        "ar": "صلصة طماطم، جبنة، فطر، بصل، فليفلة خضراء، زيتون أسود، ذرة، ثوم، أوريغانو."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Vegetable"
        ],
        "ar": [
          "خضار"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "armenian-pizza",
      "category": "pizza",
      "name": {
        "en": "Armenian Pizza",
        "ar": "بيتزا أرمنية"
      },
      "description": {
        "en": "Tomato sauce, cheese, soujok, mushroom, black olives, green pepper, oregano, spicy.",
        "ar": "صلصة طماطم، جبنة، سجق، فطر، زيتون أسود، فليفلة خضراء، أوريغانو، حار."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Spicy"
        ],
        "ar": [
          "حار"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "americana-pizza",
      "category": "pizza",
      "name": {
        "en": "Americana Pizza",
        "ar": "بيتزا أميركانا"
      },
      "description": {
        "en": "Tomato sauce, cheese, ham, pepperoni, mushroom, black olives, green pepper, oregano, garlic.",
        "ar": "صلصة طماطم، جبنة، هم، بيبروني، فطر، زيتون أسود، فليفلة خضراء، أوريغانو، ثوم."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Loaded"
        ],
        "ar": [
          "غنية"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "crunchy-hot-dog-pizza",
      "category": "pizza",
      "name": {
        "en": "Crunchy Hot Dog Pizza",
        "ar": "بيتزا هوت دوغ كرنشي"
      },
      "description": {
        "en": "Tomato sauce, cheese, hot dog, corn, sticks chips, oregano.",
        "ar": "صلصة طماطم، جبنة، هوت دوغ، ذرة، ستكس شيبس، أوريغانو."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Kids favorite"
        ],
        "ar": [
          "مفضل للأطفال"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "burger-pizza",
      "category": "pizza",
      "name": {
        "en": "Burger Pizza",
        "ar": "بيتزا برغر"
      },
      "description": {
        "en": "Special sauce, cheese, burger patty, tomato, onion rings, fries, oregano.",
        "ar": "صوص خاص، جبنة، برغر باتي، طماطم، حلقات بصل، بطاطا، أوريغانو."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Fusion"
        ],
        "ar": [
          "مميز"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "four-cheese-pizza",
      "category": "pizza",
      "name": {
        "en": "Four Cheese Pizza",
        "ar": "بيتزا أربع أجبان"
      },
      "description": {
        "en": "Tomato sauce, mozzarella, yellow cheddar, edam, parmesan, oregano.",
        "ar": "صلصة طماطم، موزاريلا، شيدر أصفر، إيدام، بارميزان، أوريغانو."
      },
      "price": 6.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Cheesy"
        ],
        "ar": [
          "جبنة"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "small",
              "name": {
                "en": "Small",
                "ar": "صغير"
              },
              "price": 0
            },
            {
              "id": "large",
              "name": {
                "en": "Large",
                "ar": "كبير"
              },
              "price": 3.0
            },
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 8.0
            }
          ]
        },
        {
          "id": "extra-cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Extra cheese?",
            "ar": "إضافة جبنة؟"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "No extra cheese",
                "ar": "بدون إضافة"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "choco-pizza",
      "category": "pizza",
      "name": {
        "en": "Choco Pizza",
        "ar": "بيتزا شوكو"
      },
      "description": {
        "en": "Chocolate and pineapples.",
        "ar": "شوكولاتة وأناناس."
      },
      "price": 6.0,
      "prepTime": "10 min",
      "badges": {
        "en": [
          "Sweet pizza"
        ],
        "ar": [
          "بيتزا حلوة"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "regular",
              "name": {
                "en": "Regular",
                "ar": "عادي"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "quattro-pizza",
      "category": "pizza",
      "name": {
        "en": "Quattro Pizza",
        "ar": "بيتزا كواترو"
      },
      "description": {
        "en": "Signature quattro style pizza.",
        "ar": "بيتزا كواترو الخاصة."
      },
      "price": 15.0,
      "prepTime": "13 min",
      "badges": {
        "en": [
          "Special"
        ],
        "ar": [
          "خاص"
        ]
      },
      "image": "/assets/pizza-spread.png",
      "options": [
        {
          "id": "size",
          "type": "single",
          "required": true,
          "name": {
            "en": "Size",
            "ar": "الحجم"
          },
          "choices": [
            {
              "id": "family",
              "name": {
                "en": "Family",
                "ar": "عائلي"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "crab-salad",
      "category": "salads",
      "name": {
        "en": "Crab Salad",
        "ar": "سلطة كراب"
      },
      "description": {
        "en": "Crab, cucumber, carrot, iceberg, and corn.",
        "ar": "كراب، خيار، جزر، آيسبرغ، وذرة."
      },
      "price": 9.0,
      "prepTime": "8 min",
      "badges": {
        "en": [
          "Fresh"
        ],
        "ar": [
          "طازج"
        ]
      },
      "image": "/assets/salad-bowl.png",
      "options": [
        {
          "id": "dressing",
          "type": "single",
          "required": true,
          "name": {
            "en": "Dressing",
            "ar": "التتبيلة"
          },
          "choices": [
            {
              "id": "light",
              "name": {
                "en": "Light lemon",
                "ar": "ليمون خفيف"
              },
              "price": 0
            },
            {
              "id": "thousand",
              "name": {
                "en": "Thousand island",
                "ar": "ألف جزيرة"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "jazz-chicken-salad",
      "category": "salads",
      "name": {
        "en": "Jazz Chicken Salad",
        "ar": "سلطة جاز بالدجاج"
      },
      "description": {
        "en": "Chicken, iceberg, croutons, and parmesan cheese.",
        "ar": "دجاج، آيسبرغ، كروتون، وجبنة بارميزان."
      },
      "price": 9.0,
      "prepTime": "8 min",
      "badges": {
        "en": [
          "Fresh",
          "Best seller"
        ],
        "ar": [
          "طازج",
          "الأكثر مبيعاً"
        ]
      },
      "image": "/assets/salad-bowl.png",
      "options": [
        {
          "id": "dressing",
          "type": "single",
          "required": true,
          "name": {
            "en": "Dressing",
            "ar": "التتبيلة"
          },
          "choices": [
            {
              "id": "caesar",
              "name": {
                "en": "Caesar",
                "ar": "سيزر"
              },
              "price": 0
            },
            {
              "id": "ranch",
              "name": {
                "en": "Ranch",
                "ar": "رانش"
              },
              "price": 0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "greek-salad",
      "category": "salads",
      "name": {
        "en": "Greek Salad",
        "ar": "سلطة يونانية"
      },
      "description": {
        "en": "Iceberg, tomato, cucumbers, feta cheese, black olives, and oregano.",
        "ar": "آيسبرغ، طماطم، خيار، جبنة فيتا، زيتون أسود، وأوريغانو."
      },
      "price": 7.5,
      "prepTime": "7 min",
      "badges": {
        "en": [
          "Fresh"
        ],
        "ar": [
          "طازج"
        ]
      },
      "image": "/assets/salad-bowl.png",
      "options": [
        {
          "id": "dressing",
          "type": "single",
          "required": true,
          "name": {
            "en": "Dressing",
            "ar": "التتبيلة"
          },
          "choices": [
            {
              "id": "olive-oil",
              "name": {
                "en": "Olive oil",
                "ar": "زيت زيتون"
              },
              "price": 0
            },
            {
              "id": "lemon",
              "name": {
                "en": "Lemon",
                "ar": "ليمون"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "jazz-burger",
      "category": "burgers",
      "name": {
        "en": "Jazz Burger",
        "ar": "جاز برغر"
      },
      "description": {
        "en": "Beef or chicken, ham, cheese, sticks chips, cheddar, mushroom, mayo, iceberg, onions, and tomato.",
        "ar": "لحم بقري أو دجاج، هم، جبنة، ستكس شيبس، شيدر، فطر، مايو، آيسبرغ، بصل، وطماطم."
      },
      "price": 7.0,
      "prepTime": "11 min",
      "badges": {
        "en": [
          "Signature"
        ],
        "ar": [
          "سيغنتشر"
        ]
      },
      "image": "/assets/burger-classic.png",
      "options": [
        {
          "id": "protein",
          "type": "single",
          "required": true,
          "name": {
            "en": "Protein",
            "ar": "النوع"
          },
          "choices": [
            {
              "id": "beef",
              "name": {
                "en": "Beef",
                "ar": "لحم"
              },
              "price": 0
            },
            {
              "id": "chicken",
              "name": {
                "en": "Chicken",
                "ar": "دجاج"
              },
              "price": 0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "classic-burger",
      "category": "burgers",
      "name": {
        "en": "Classic Burger",
        "ar": "كلاسيك برغر"
      },
      "description": {
        "en": "Beef, mayo, iceberg, onions, tomato, and cheddar.",
        "ar": "لحم بقري، مايو، آيسبرغ، بصل، طماطم، وشيدر."
      },
      "price": 6.0,
      "prepTime": "10 min",
      "badges": {
        "en": [
          "Classic"
        ],
        "ar": [
          "كلاسيك"
        ]
      },
      "image": "/assets/burger-classic.png",
      "options": [
        {
          "id": "cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Cheddar",
            "ar": "الشيدر"
          },
          "choices": [
            {
              "id": "regular",
              "name": {
                "en": "Regular cheddar",
                "ar": "شيدر عادي"
              },
              "price": 0
            },
            {
              "id": "extra",
              "name": {
                "en": "Extra cheddar",
                "ar": "شيدر إضافي"
              },
              "price": 1.0
            }
          ]
        }
      ]
    },
    {
      "id": "crunchy-chicken-burger",
      "category": "burgers",
      "name": {
        "en": "Crunchy Chicken Burger",
        "ar": "كرنشي تشيكن برغر"
      },
      "description": {
        "en": "Chicken, garlic, mayo, iceberg, sticks chips, and cheddar.",
        "ar": "دجاج، ثوم، مايو، آيسبرغ، ستكس شيبس، وشيدر."
      },
      "price": 6.0,
      "prepTime": "10 min",
      "badges": {
        "en": [
          "Crispy"
        ],
        "ar": [
          "مقرمش"
        ]
      },
      "image": "/assets/burger-classic.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "garlic",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز الثوم"
              },
              "price": 0
            },
            {
              "id": "spicy",
              "name": {
                "en": "Spicy mayo",
                "ar": "مايونيز حار"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "jazz-burger-platter",
      "category": "platters",
      "name": {
        "en": "Jazz Burger + Fries + Coleslaw",
        "ar": "جاز برغر + بطاطا + كولسلو"
      },
      "description": {
        "en": "Beef or chicken, ham, cheese, sticks chips, cheddar, mushroom, mayo, iceberg, onions, and tomato. Served with fries and coleslaw.",
        "ar": "لحم بقري أو دجاج، هم، جبنة، ستكس شيبس، شيدر، فطر، مايو، آيسبرغ، بصل، وطماطم. يقدم مع بطاطا وكولسلو."
      },
      "price": 12.0,
      "prepTime": "13 min",
      "badges": {
        "en": [
          "Meal"
        ],
        "ar": [
          "وجبة"
        ]
      },
      "image": "/assets/burger-platter.png",
      "options": [
        {
          "id": "protein",
          "type": "single",
          "required": true,
          "name": {
            "en": "Protein",
            "ar": "النوع"
          },
          "choices": [
            {
              "id": "beef",
              "name": {
                "en": "Beef",
                "ar": "لحم"
              },
              "price": 0
            },
            {
              "id": "chicken",
              "name": {
                "en": "Chicken",
                "ar": "دجاج"
              },
              "price": 0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "classic-burger-platter",
      "category": "platters",
      "name": {
        "en": "Classic Burger + Fries + Coleslaw",
        "ar": "كلاسيك برغر + بطاطا + كولسلو"
      },
      "description": {
        "en": "Beef, mayo, iceberg, onions, tomato, and cheddar. Served with fries and coleslaw.",
        "ar": "لحم بقري، مايو، آيسبرغ، بصل، طماطم، وشيدر. يقدم مع بطاطا وكولسلو."
      },
      "price": 10.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Meal"
        ],
        "ar": [
          "وجبة"
        ]
      },
      "image": "/assets/burger-platter.png",
      "options": []
    },
    {
      "id": "crunchy-chicken-platter",
      "category": "platters",
      "name": {
        "en": "Crunchy Chicken Burger + Fries + Coleslaw",
        "ar": "كرنشي تشيكن برغر + بطاطا + كولسلو"
      },
      "description": {
        "en": "Chicken, garlic, mayo, iceberg, sticks chips, and cheddar. Served with fries and coleslaw.",
        "ar": "دجاج، ثوم، مايو، آيسبرغ، ستكس شيبس، وشيدر. يقدم مع بطاطا وكولسلو."
      },
      "price": 10.0,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Meal"
        ],
        "ar": [
          "وجبة"
        ]
      },
      "image": "/assets/burger-platter.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "garlic",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز الثوم"
              },
              "price": 0
            },
            {
              "id": "spicy",
              "name": {
                "en": "Spicy mayo",
                "ar": "مايونيز حار"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "submarine",
      "category": "sub-sandwich",
      "name": {
        "en": "Submarine",
        "ar": "سابمارين"
      },
      "description": {
        "en": "Ham, salame, mozzarella, iceberg, tomato, pickles, and onion.",
        "ar": "هم، سلامي، موزاريلا، آيسبرغ، طماطم، مخلل، وبصل."
      },
      "price": 7.0,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Cold sandwich"
        ],
        "ar": [
          "ساندويتش بارد"
        ]
      },
      "image": "/assets/sub-sandwiches.png",
      "options": [
        {
          "id": "toast",
          "type": "single",
          "required": true,
          "name": {
            "en": "Toasted",
            "ar": "تحميص"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "Not toasted",
                "ar": "بدون تحميص"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Toasted",
                "ar": "محمص"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "chicken-crispy-sub",
      "category": "sub-sandwich",
      "name": {
        "en": "Chicken Crispy Sub",
        "ar": "تشيكن كرسبي ساب"
      },
      "description": {
        "en": "Chicken, iceberg, ham, mozzarella, garlic mayo, and pickles.",
        "ar": "دجاج، آيسبرغ، هم، موزاريلا، مايونيز الثوم، ومخلل."
      },
      "price": 7.0,
      "prepTime": "10 min",
      "badges": {
        "en": [
          "Crispy"
        ],
        "ar": [
          "مقرمش"
        ]
      },
      "image": "/assets/sub-sandwiches.png",
      "options": [
        {
          "id": "toast",
          "type": "single",
          "required": true,
          "name": {
            "en": "Toasted",
            "ar": "تحميص"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "Not toasted",
                "ar": "بدون تحميص"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Toasted",
                "ar": "محمص"
              },
              "price": 0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "jazz-steak-sub",
      "category": "sub-sandwich",
      "name": {
        "en": "Jazz Steak Sub",
        "ar": "جاز ستيك ساب"
      },
      "description": {
        "en": "Steak, cheese, tomato, iceberg, and special sauce.",
        "ar": "ستيك، جبنة، طماطم، آيسبرغ، وصوص خاص."
      },
      "price": 8.0,
      "prepTime": "10 min",
      "badges": {
        "en": [
          "Steak"
        ],
        "ar": [
          "ستيك"
        ]
      },
      "image": "/assets/sub-sandwiches.png",
      "options": [
        {
          "id": "toast",
          "type": "single",
          "required": true,
          "name": {
            "en": "Toasted",
            "ar": "تحميص"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "Not toasted",
                "ar": "بدون تحميص"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Toasted",
                "ar": "محمص"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "tuna-crunchy-sub",
      "category": "sub-sandwich",
      "name": {
        "en": "Tuna Crunchy Sub",
        "ar": "تونة كرنشي ساب"
      },
      "description": {
        "en": "Tuna, onions, mayo, iceberg, pickles, corn, and sticks chips.",
        "ar": "تونة، بصل، مايو، آيسبرغ، مخلل، ذرة، وستكس شيبس."
      },
      "price": 7.0,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Tuna"
        ],
        "ar": [
          "تونة"
        ]
      },
      "image": "/assets/sub-sandwiches.png",
      "options": [
        {
          "id": "toast",
          "type": "single",
          "required": true,
          "name": {
            "en": "Toasted",
            "ar": "تحميص"
          },
          "choices": [
            {
              "id": "no",
              "name": {
                "en": "Not toasted",
                "ar": "بدون تحميص"
              },
              "price": 0
            },
            {
              "id": "yes",
              "name": {
                "en": "Toasted",
                "ar": "محمص"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "go-combo",
      "category": "go-combo",
      "name": {
        "en": "Go Combo",
        "ar": "جو كومبو"
      },
      "description": {
        "en": "Coleslaw, fries, BBQ and mayo dip, and soft drink.",
        "ar": "كولسلو، بطاطا، صوص باربكيو ومايونيز، ومشروب غازي."
      },
      "price": 5.0,
      "prepTime": "6 min",
      "badges": {
        "en": [
          "Add-on combo"
        ],
        "ar": [
          "كومبو إضافي"
        ]
      },
      "image": "/assets/burger-platter.png",
      "options": [
        {
          "id": "flavor",
          "type": "single",
          "required": true,
          "name": {
            "en": "Flavor",
            "ar": "النكهة"
          },
          "choices": [
            {
              "id": "cola",
              "name": {
                "en": "Cola",
                "ar": "كولا"
              },
              "price": 0
            },
            {
              "id": "lemon-lime",
              "name": {
                "en": "Lemon-lime",
                "ar": "ليمون ولايم"
              },
              "price": 0
            },
            {
              "id": "orange",
              "name": {
                "en": "Orange",
                "ar": "برتقال"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "jazz-steak-main",
      "category": "main-course",
      "name": {
        "en": "Jazz Steak",
        "ar": "جاز ستيك"
      },
      "description": {
        "en": "Grilled steak served with wedges, salad, and mushroom sauce.",
        "ar": "ستيك مشوي يقدم مع ودجز وسلطة وصوص الفطر."
      },
      "price": 14.0,
      "prepTime": "15 min",
      "badges": {
        "en": [
          "Signature"
        ],
        "ar": [
          "سيغنتشر"
        ]
      },
      "image": "/assets/main-course.png",
      "options": [
        {
          "id": "doneness",
          "type": "single",
          "required": true,
          "name": {
            "en": "Doneness",
            "ar": "درجة الاستواء"
          },
          "choices": [
            {
              "id": "medium",
              "name": {
                "en": "Medium",
                "ar": "متوسط"
              },
              "price": 0
            },
            {
              "id": "well",
              "name": {
                "en": "Well done",
                "ar": "مستوي جيداً"
              },
              "price": 0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "chicken-breast-main",
      "category": "main-course",
      "name": {
        "en": "Chicken Breast",
        "ar": "صدر دجاج"
      },
      "description": {
        "en": "Grilled chicken breast served with fries, coleslaw, and garlic dip.",
        "ar": "صدر دجاج مشوي يقدم مع بطاطا وكولسلو وصوص الثوم."
      },
      "price": 12.0,
      "prepTime": "14 min",
      "badges": {
        "en": [
          "Grilled"
        ],
        "ar": [
          "مشوي"
        ]
      },
      "image": "/assets/main-course.png",
      "options": [
        {
          "id": "dip",
          "type": "single",
          "required": true,
          "name": {
            "en": "Dip",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "garlic",
              "name": {
                "en": "Garlic dip",
                "ar": "صوص الثوم"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ dip",
                "ar": "صوص باربكيو"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "boneless-chicken-wrap",
      "category": "wrap-sandwich",
      "name": {
        "en": "Boneless Chicken",
        "ar": "راب دجاج بونلس"
      },
      "description": {
        "en": "Boneless chicken wrap.",
        "ar": "راب دجاج بونلس."
      },
      "price": 6.0,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Wrap"
        ],
        "ar": [
          "راب"
        ]
      },
      "image": "/assets/wraps.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "garlic",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز الثوم"
              },
              "price": 0
            },
            {
              "id": "bbq",
              "name": {
                "en": "BBQ",
                "ar": "باربكيو"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "crispy-chicken-wrap",
      "category": "wrap-sandwich",
      "name": {
        "en": "Crispy Chicken",
        "ar": "راب تشيكن كرسبي"
      },
      "description": {
        "en": "Crispy chicken wrap.",
        "ar": "راب دجاج مقرمش."
      },
      "price": 6.0,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Crispy"
        ],
        "ar": [
          "مقرمش"
        ]
      },
      "image": "/assets/wraps.png",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "garlic",
              "name": {
                "en": "Garlic mayo",
                "ar": "مايونيز الثوم"
              },
              "price": 0
            },
            {
              "id": "spicy",
              "name": {
                "en": "Spicy mayo",
                "ar": "مايونيز حار"
              },
              "price": 0
            }
          ]
        }
      ],
      "featured": true
    },
    {
      "id": "chilly-chicken-wrap",
      "category": "wrap-sandwich",
      "name": {
        "en": "Chilly Chicken",
        "ar": "راب تشيلي تشيكن"
      },
      "description": {
        "en": "Spicy chicken wrap.",
        "ar": "راب دجاج حار."
      },
      "price": 6.0,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Spicy"
        ],
        "ar": [
          "حار"
        ]
      },
      "image": "/assets/wraps.png",
      "options": [
        {
          "id": "spicy",
          "type": "single",
          "required": true,
          "name": {
            "en": "Spice level",
            "ar": "درجة الحراوة"
          },
          "choices": [
            {
              "id": "normal",
              "name": {
                "en": "Normal",
                "ar": "عادي"
              },
              "price": 0
            },
            {
              "id": "hot",
              "name": {
                "en": "Hot",
                "ar": "حار"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "soft-drink",
      "category": "beverage",
      "name": {
        "en": "Soft Drink",
        "ar": "مشروب غازي"
      },
      "description": {
        "en": "Chilled soft drink.",
        "ar": "مشروب غازي بارد."
      },
      "price": 1.5,
      "prepTime": "2 min",
      "badges": {
        "en": [
          "Cold"
        ],
        "ar": [
          "بارد"
        ]
      },
      "image": "/assets/beverages.png",
      "options": [
        {
          "id": "flavor",
          "type": "single",
          "required": true,
          "name": {
            "en": "Flavor",
            "ar": "النكهة"
          },
          "choices": [
            {
              "id": "cola",
              "name": {
                "en": "Cola",
                "ar": "كولا"
              },
              "price": 0
            },
            {
              "id": "lemon-lime",
              "name": {
                "en": "Lemon-lime",
                "ar": "ليمون ولايم"
              },
              "price": 0
            },
            {
              "id": "orange",
              "name": {
                "en": "Orange",
                "ar": "برتقال"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "ice-tea",
      "category": "beverage",
      "name": {
        "en": "Ice Tea",
        "ar": "شاي مثلج"
      },
      "description": {
        "en": "Refreshing iced tea.",
        "ar": "شاي مثلج منعش."
      },
      "price": 2.0,
      "prepTime": "2 min",
      "badges": {
        "en": [
          "Cold"
        ],
        "ar": [
          "بارد"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    },
    {
      "id": "water-big",
      "category": "beverage",
      "name": {
        "en": "Water Big",
        "ar": "مياه كبيرة"
      },
      "description": {
        "en": "Large bottle of water.",
        "ar": "عبوة مياه كبيرة."
      },
      "price": 2.0,
      "prepTime": "1 min",
      "badges": {
        "en": [
          "Bottle"
        ],
        "ar": [
          "عبوة"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    },
    {
      "id": "water-small",
      "category": "beverage",
      "name": {
        "en": "Water Small",
        "ar": "مياه صغيرة"
      },
      "description": {
        "en": "Small bottle of water.",
        "ar": "عبوة مياه صغيرة."
      },
      "price": 0.5,
      "prepTime": "1 min",
      "badges": {
        "en": [
          "Bottle"
        ],
        "ar": [
          "عبوة"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    },
    {
      "id": "sparkling-water",
      "category": "beverage",
      "name": {
        "en": "Sparkling Water",
        "ar": "مياه غازية"
      },
      "description": {
        "en": "Sparkling water.",
        "ar": "مياه غازية."
      },
      "price": 2.0,
      "prepTime": "1 min",
      "badges": {
        "en": [
          "Sparkling"
        ],
        "ar": [
          "غازية"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    },
    {
      "id": "energy-drink",
      "category": "beverage",
      "name": {
        "en": "Energy Drink",
        "ar": "مشروب طاقة"
      },
      "description": {
        "en": "Cold energy drink.",
        "ar": "مشروب طاقة بارد."
      },
      "price": 2.0,
      "prepTime": "1 min",
      "badges": {
        "en": [
          "Cold"
        ],
        "ar": [
          "بارد"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    },
    {
      "id": "juice",
      "category": "beverage",
      "name": {
        "en": "Juice",
        "ar": "عصير"
      },
      "description": {
        "en": "Fresh juice.",
        "ar": "عصير طازج."
      },
      "price": 1.0,
      "prepTime": "2 min",
      "badges": {
        "en": [
          "Fresh"
        ],
        "ar": [
          "طازج"
        ]
      },
      "image": "/assets/beverages.png",
      "options": [
        {
          "id": "juice",
          "type": "single",
          "required": true,
          "name": {
            "en": "Juice flavor",
            "ar": "نكهة العصير"
          },
          "choices": [
            {
              "id": "orange",
              "name": {
                "en": "Orange",
                "ar": "برتقال"
              },
              "price": 0
            },
            {
              "id": "apple",
              "name": {
                "en": "Apple",
                "ar": "تفاح"
              },
              "price": 0
            },
            {
              "id": "cocktail",
              "name": {
                "en": "Cocktail",
                "ar": "كوكتيل"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "espresso",
      "category": "beverage",
      "name": {
        "en": "Espresso",
        "ar": "إسبريسو"
      },
      "description": {
        "en": "Single espresso shot.",
        "ar": "شوت إسبريسو."
      },
      "price": 1.1,
      "prepTime": "2 min",
      "badges": {
        "en": [
          "Coffee"
        ],
        "ar": [
          "قهوة"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    },
    {
      "id": "nescafe",
      "category": "beverage",
      "name": {
        "en": "Nescafe",
        "ar": "نسكافيه"
      },
      "description": {
        "en": "Hot nescafe.",
        "ar": "نسكافيه ساخن."
      },
      "price": 1.6,
      "prepTime": "2 min",
      "badges": {
        "en": [
          "Hot"
        ],
        "ar": [
          "ساخن"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    },
    {
      "id": "cappuccino",
      "category": "beverage",
      "name": {
        "en": "Cappuccino",
        "ar": "كابتشينو"
      },
      "description": {
        "en": "Hot cappuccino.",
        "ar": "كابتشينو ساخن."
      },
      "price": 1.6,
      "prepTime": "3 min",
      "badges": {
        "en": [
          "Coffee"
        ],
        "ar": [
          "قهوة"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    },
    {
      "id": "hot-black-tea",
      "category": "beverage",
      "name": {
        "en": "Hot Black Tea",
        "ar": "شاي أسود ساخن"
      },
      "description": {
        "en": "Hot black tea.",
        "ar": "شاي أسود ساخن."
      },
      "price": 1.0,
      "prepTime": "2 min",
      "badges": {
        "en": [
          "Hot"
        ],
        "ar": [
          "ساخن"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    },
    {
      "id": "hot-chocolate",
      "category": "beverage",
      "name": {
        "en": "Hot Chocolate",
        "ar": "هوت شوكليت"
      },
      "description": {
        "en": "Hot chocolate.",
        "ar": "هوت شوكليت."
      },
      "price": 3.0,
      "prepTime": "3 min",
      "badges": {
        "en": [
          "Hot"
        ],
        "ar": [
          "ساخن"
        ]
      },
      "image": "/assets/beverages.png",
      "options": []
    }
  ]
};

export default menu;
