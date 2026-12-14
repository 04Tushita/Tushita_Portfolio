// Three accessibility projects, written from Tushita’s own project decks and bug report.
export const a11yProjects = [
 {
  "id": "a11y-audit",
  "group": "accessibility",
  "title": "Accessibility Audit: Meesho",
  "subtitle": "Testing an e-commerce website with a keyboard, a screen reader and a contrast analyzer",
  "tags": [
   "Accessible Design",
   "Accessibility Audit",
   "WCAG"
  ],
  "hook": "Shopping without a mouse.",
  "summary": "An accessibility audit of the Meesho website. I tested four everyday shopping tasks with keyboard navigation, VoiceOver and a colour contrast analyzer, then wrote up every bug with steps, impacted users and the expected behaviour.",
  "thumb": "work/a11y-audit/thumb.webp",
  "cover": "work/a11y-audit/thumb.webp",
  "type": "Accessibility · Audit",
  "year": "2026",
  "color": "plum",
  "cardTags": [
   "Accessibility",
   "Audit",
   "WCAG"
  ],
  "meta": {
   "Role": "Solo project",
   "Course": "GD 575 · Accessible Design",
   "Tested on": "Google Chrome · macOS",
   "Tools": "Keyboard navigation, VoiceOver, Colour Contrast Analyzer"
  },
  "sections": [
   {
    "id": "site",
    "title": "The Website",
    "nav": "Website",
    "blocks": [
     {
      "t": "p",
      "text": "“Meesho” is an indian e-commerce company and social commerce platform that connects sellers, resellers, and consumers, offering a wide range of products across fashion, beauty, and home goods."
     },
     {
      "t": "img",
      "src": "work/a11y-audit/k1-1.webp",
      "caption": "The Meesho homepage, tested on Google Chrome."
     }
    ]
   },
   {
    "id": "method",
    "title": "Methodology",
    "nav": "Method",
    "blocks": [
     {
      "t": "p",
      "text": "Tools used for testing accessibility."
     },
     {
      "t": "cards",
      "numbered": true,
      "items": [
       {
        "kicker": "Tool 1",
        "title": "Keyboard Navigation",
        "text": "Used to navigate the website without using mouse. Identified non-operable elements and missing focus indicators."
       },
       {
        "kicker": "Tool 2",
        "title": "VoiceOver",
        "text": "Used to test screen reader announcements and experience. Identified improper grouping and missing labels."
       },
       {
        "kicker": "Tool 3",
        "title": "Colour Contrast Analyzer",
        "text": "Used to measure text and UI contrast ratios against WCAG guidelines. Identified low contrasts text colours that failed accessibility standards."
       }
      ]
     }
    ]
   },
   {
    "id": "usecases",
    "title": "Explored Use-Cases",
    "nav": "Use-cases",
    "blocks": [
     {
      "t": "list",
      "ordered": true,
      "items": [
       "Browsing the “Meesho” website homepage, checking through different categories/options.",
       "Using the “Filter” Sidebar, to filter out some particular products.",
       "Choosing a product, selecting the size and adding to cart.",
       "Checking the delivery date of the product."
      ]
     }
    ]
   },
   {
    "id": "bug1",
    "title": "Bug 1: Incomplete Keyboard Navigation of Primary Website Elements",
    "nav": "Bug 1",
    "blocks": [
     {
      "t": "list",
      "items": [
       "Keyboard navigation skips primary elements (i.e the “Profile” icon) and jumps directly to the “Cart” icon.",
       "The top categories bar is not accessible through keyboard navigation. Can only be accessed with mouse click/hover."
      ]
     },
     {
      "t": "line",
      "label": "Bug 1 keyboard screenshots",
      "sets": [
       {
        "key": "key",
        "label": "Keyboard",
        "items": [
         {
          "src": "work/a11y-audit/home-bug1.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 1 of the Meesho website",
          "title": "Tabbing through the homepage"
         },
         {
          "src": "work/a11y-audit/k1-1.webp",
          "ar": 1.8151,
          "alt": "Keyboard navigation screenshot 2 of the Meesho website",
          "title": "Tabbing through the homepage"
         },
         {
          "src": "work/a11y-audit/k1-2.webp",
          "ar": 2.0053,
          "alt": "Keyboard navigation screenshot 3 of the Meesho website",
          "title": "Tabbing through the homepage"
         },
         {
          "src": "work/a11y-audit/k1-3.webp",
          "ar": 2.0053,
          "alt": "Keyboard navigation screenshot 4 of the Meesho website",
          "title": "Tabbing through the homepage"
         },
         {
          "src": "work/a11y-audit/k1-4.webp",
          "ar": 1.8151,
          "alt": "Keyboard navigation screenshot 5 of the Meesho website",
          "title": "Tabbing through the homepage"
         },
         {
          "src": "work/a11y-audit/k1-5.webp",
          "ar": 1.8151,
          "alt": "Keyboard navigation screenshot 6 of the Meesho website",
          "title": "Tabbing through the homepage"
         },
         {
          "src": "work/a11y-audit/k1-6.webp",
          "ar": 2.0405,
          "alt": "Keyboard navigation screenshot 7 of the Meesho website",
          "title": "Tabbing through the homepage"
         }
        ]
       },
       {
        "key": "sr",
        "label": "Screen reader (VoiceOver)",
        "items": [
         {
          "src": "work/a11y-audit/sr1-1.webp",
          "ar": 1.9832,
          "alt": "VoiceOver screenshot 1 of the Meesho website",
          "title": "Listening to the homepage",
          "text": "Screen Reader considers the top categories bar as a single group and reads it out as normal text, not menu buttons."
         },
         {
          "src": "work/a11y-audit/sr1-2.webp",
          "ar": 1.8151,
          "alt": "VoiceOver screenshot 2 of the Meesho website",
          "title": "Listening to the homepage"
         },
         {
          "src": "work/a11y-audit/sr1-3.webp",
          "ar": 2.0405,
          "alt": "VoiceOver screenshot 3 of the Meesho website",
          "title": "Listening to the homepage"
         },
         {
          "src": "work/a11y-audit/sr1-4.webp",
          "ar": 1.9783,
          "alt": "VoiceOver screenshot 4 of the Meesho website",
          "title": "Listening to the homepage",
          "text": "Screen Reader reads particular category of the “Original Brands” section as the section heading name itself and not the category name for each one of them."
         },
         {
          "src": "work/a11y-audit/sr1-5.webp",
          "ar": 2.016,
          "alt": "VoiceOver screenshot 5 of the Meesho website",
          "title": "Listening to the homepage"
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "bug2",
    "title": "Bug 2: Filter Section is not Accessible via Keyboard",
    "nav": "Bug 2",
    "blocks": [
     {
      "t": "list",
      "items": [
       "The filter checkboxes are not accessible through the Tab key.",
       "The focus directly goes to “Show more” option from the “Search” text field, skipping all the checkboxes in between."
      ]
     },
     {
      "t": "line",
      "label": "Bug 2 screenshots",
      "sets": [
       {
        "key": "key",
        "label": "Keyboard",
        "items": [
         {
          "src": "work/a11y-audit/bug2.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 1 of the Meesho website",
          "title": "Tabbing through the filters"
         },
         {
          "src": "work/a11y-audit/k2-1.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 2 of the Meesho website",
          "title": "Tabbing through the filters"
         },
         {
          "src": "work/a11y-audit/k2-2.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 3 of the Meesho website",
          "title": "Tabbing through the filters"
         },
         {
          "src": "work/a11y-audit/k2-3.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 4 of the Meesho website",
          "title": "Tabbing through the filters"
         }
        ]
       },
       {
        "key": "sr",
        "label": "Screen reader (VoiceOver)",
        "items": [
         {
          "src": "work/a11y-audit/sr2-1.webp",
          "ar": 1.9688,
          "alt": "VoiceOver screenshot 1 of the Meesho website",
          "title": "Listening to the filters",
          "text": "Screen Reader does not read the “FILTERS” section heading and directly announces the “Search” text field."
         },
         {
          "src": "work/a11y-audit/sr2-2.webp",
          "ar": 2.016,
          "alt": "VoiceOver screenshot 2 of the Meesho website",
          "title": "Listening to the filters"
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "bug3",
    "title": "Bug 3: Size Selection Not Accessible through Keyboard",
    "nav": "Bug 3",
    "blocks": [
     {
      "t": "list",
      "items": [
       "The “Select Size” section cannot be accessible through Keyboard. It requires a mouse interaction for its selection.",
       "The “Enter Delivery Pincode” field is incorrectly labeled for screen reader."
      ]
     },
     {
      "t": "line",
      "label": "Bug 3 screenshots",
      "sets": [
       {
        "key": "key",
        "label": "Keyboard",
        "items": [
         {
          "src": "work/a11y-audit/bug3.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 1 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-1.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 2 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-2.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 3 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-3.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 4 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-4.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 5 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-5.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 6 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-6.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 7 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-7.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 8 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-8.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 9 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-9.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 10 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-10.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 11 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-11.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 12 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         },
         {
          "src": "work/a11y-audit/k3-12.webp",
          "ar": 2.016,
          "alt": "Keyboard navigation screenshot 13 of the Meesho website",
          "title": "Choosing a size and checking delivery"
         }
        ]
       },
       {
        "key": "sr",
        "label": "Screen reader (VoiceOver)",
        "items": [
         {
          "src": "work/a11y-audit/sr3-1.webp",
          "ar": 1.9817,
          "alt": "VoiceOver screenshot 1 of the Meesho website",
          "title": "Listening to the product page",
          "text": "Screen Reader reads the “Enter Delivery Pincode” text field as “Edit Text Telephone”.(improper label for text field)"
         },
         {
          "src": "work/a11y-audit/sr3-2.webp",
          "ar": 2.016,
          "alt": "VoiceOver screenshot 2 of the Meesho website",
          "title": "Listening to the product page"
         },
         {
          "src": "work/a11y-audit/sr3-3.webp",
          "ar": 2.016,
          "alt": "VoiceOver screenshot 3 of the Meesho website",
          "title": "Listening to the product page"
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "contrast",
    "title": "Color Contrast Analyzer",
    "nav": "Contrast",
    "blocks": [
     {
      "t": "swatches",
      "items": [
       {
        "fg": "#8B8BA3",
        "bg": "#FFFFFF",
        "ratio": 3.32,
        "title": "Light gray text on white background",
        "text": "Light gray (#8B8BA3) text on a white (#FFFFFF) background does not meet the WCAG (AA) and (AAA) standards."
       },
       {
        "fg": "#F69107",
        "bg": "#861370",
        "ratio": 3.83,
        "title": "Orange text on purple background",
        "text": "Orange (#F69107) text on a purple (#861370) background does not meet the WCAG (AA) and (AAA) standards."
       }
      ]
     },
     {
      "t": "gallery",
      "cols": 2,
      "items": [
       {
        "src": "work/a11y-audit/cc-1.webp"
       },
       {
        "src": "work/a11y-audit/cc-2.webp"
       },
       {
        "src": "work/a11y-audit/cc-3.webp"
       },
       {
        "src": "work/a11y-audit/cc-4.webp"
       }
      ]
     }
    ]
   },
   {
    "id": "report",
    "title": "The Bug Report",
    "nav": "Report",
    "blocks": [
     {
      "t": "p",
      "text": "Each bug was written up with the testing environment, the steps taken to generate the issue, the impacted users and the expected behavior."
     },
     {
      "t": "cards",
      "items": [
       {
        "kicker": "Bug 01",
        "title": "Missing Visible Focus Indicator on Search Field",
        "text": "The search input field should display a clear visible focus indicator with proper contrast ratio against adjacent colors."
       },
       {
        "kicker": "Bug 02",
        "title": "Incomplete Keyboard Navigation of Primary Website Elements",
        "text": "All the important/primary elements of the website should be accessible/reachable via keyboard navigation as well. (i.e the “Profile” icon)"
       },
       {
        "kicker": "Bug 03",
        "title": "Categories Navigation Bar and Dropdown not accessible via Keyboard",
        "text": "Each category menu item should have a visible focus indicator, and should be expandable with the “enter” / “space” key."
       },
       {
        "kicker": "Bug 04",
        "title": "Filter Section is not Accessible via Keyboard",
        "text": "Each checkbox should be individually focused and have a proper label to it for the screen reader."
       },
       {
        "kicker": "Bug 05",
        "title": "Size Selection Not Accessible through Keyboard Navigation",
        "text": "The focus should move to the “Select size” option first and then to the “Add to cart” button, and in case an error message occurs, the focus should directly jump to the error message."
       },
       {
        "kicker": "Bug 06",
        "title": "Delivery Pincode Field not Properly Labeled",
        "text": "The focus should move to the result of the “Check Delivery Date” option and the input text field should have proper label associated with it, for screen reader navigation."
       },
       {
        "kicker": "Bug 07",
        "title": "Contrast issue: Light gray text on white background",
        "text": "The text colour should achieve an acceptable WCAG contrast ratio, while maintaining the brand palette consistency."
       },
       {
        "kicker": "Bug 08",
        "title": "Contrast issue: Orange text on purple background",
        "text": "The text colour should achieve an acceptable WCAG contrast ratio, while maintaining the brand palette consistency."
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "a11y-dataviz",
  "group": "accessibility",
  "title": "Accessible Data Visualization",
  "subtitle": "A tree map of the most streamed artists on Spotify, designed for people with Cerebral/Cortical Visual Impairment",
  "tags": [
   "Accessible Design",
   "Data Visualization",
   "CVI"
  ],
  "hook": "A tree map you can hear.",
  "summary": "With Donte Coleman, I designed a tree map of the Top 10 Most Streamed Artists of All Time on Spotify for a user with Cerebral/Cortical Visual Impairment (CVI): bright, high-contrast colours, keyboard navigation rules and sounds that tell you where you are.",
  "thumb": "work/a11y-dataviz/thumb.webp",
  "cover": "work/a11y-dataviz/thumb.webp",
  "type": "Accessibility · Data viz",
  "year": "2026",
  "color": "violet",
  "cardTags": [
   "Accessibility",
   "Data viz",
   "CVI"
  ],
  "meta": {
   "Team": "Tushita Kaul, Donte Coleman",
   "Course": "GD 575 · Accessible Design",
   "Focus": "Cerebral/Cortical Visual Impairment (CVI)",
   "Methods": "User research, colour analysis, sound user testing"
  },
  "sections": [
   {
    "id": "cvi",
    "title": "Cerebral/Cortical Visual Impairment (CVI)",
    "nav": "CVI",
    "blocks": [
     {
      "t": "cards",
      "items": [
       {
        "kicker": "What is CVI?",
        "title": "A neurological condition",
        "text": "A neurological condition where the connection between the eyes and the brain does not function properly. (there is no cure for CVI)"
       },
       {
        "kicker": "How vision works?",
        "title": "Vision may be inconsistent",
        "text": "Sometimes the brain can process what is seen. Other times, the brain cannot interpret visual input."
       },
       {
        "kicker": "What it feels like?",
        "title": "Blobs of colour",
        "text": "The world may appear as blobs of color. Difficulty in understanding: where they are and what they are doing."
       }
      ]
     },
     {
      "t": "h3",
      "text": "Key Challenges with CVI"
     },
     {
      "t": "list",
      "items": [
       "Involuntary eye movements (side-to-side, circular, or up/down)",
       "Difficulty in focusing on Objects",
       "Cannot be corrected with glasses/contact lenses",
       "Often can only see one thing at a time",
       "Vision decreases with overstimulation"
      ]
     },
     {
      "t": "img",
      "src": "work/a11y-dataviz/cvi-vision.webp",
      "caption": "Vision with CVI"
     }
    ]
   },
   {
    "id": "persona",
    "title": "Our User Persona",
    "nav": "Persona",
    "blocks": [
     {
      "t": "persona2",
      "avatar": "work/a11y-dataviz/jamie.webp",
      "name": "Jamie",
      "bio": "Jamie is a freshmen in high school. She typically uses her phone, tablet, and computer to access information and communicate. In her free time, she listens to audio books and music on Spotify.",
      "facts": [
       [
        "Age",
        "14"
       ],
       [
        "Occupation",
        "Full time Student"
       ]
      ],
      "condition": "Cerebral/Cortical Visual Impairment (CVI)",
      "signs": [
       "Difficulty processing and interpreting visual information",
       "Inconsistent visual attention and recognition",
       "Reduced visual acuity causing blurred vision and difficulty seeing fine details",
       "Involuntary eye movements (nystagmus) affecting focus and stability",
       "Optic nerve damage leading to decreased visual signal transmission",
       "May rely more on movement, color, or familiar objects for visual recognition"
      ],
      "image": "work/a11y-dataviz/brain.webp",
      "imageAlt": "A brain scan with the visual pathways highlighted in colour",
      "note": "Cerebral (Cortical) Visual Impairment (CVI) is a brain-based visual disorder caused by damage to the parts of the brain that process visual information, rather than a problem with the eyes themselves. It affects how the brain interprets signals sent from the eyes, making it difficult to understand and respond to what is seen",
      "source": "https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/cerebral-visual-impairment-cvi"
     }
    ]
   },
   {
    "id": "data",
    "title": "Data Visualization: Tree Map",
    "nav": "Data",
    "blocks": [
     {
      "t": "p",
      "text": "Top 10 Most Streamed Artists of All Time on Spotify."
     },
     {
      "t": "img",
      "src": "work/a11y-dataviz/spotify.webp",
      "caption": "Top 10 Most Streamed Artists of All Time on Spotify"
     },
     {
      "t": "img",
      "src": "work/a11y-dataviz/treemap-example.webp",
      "caption": "Tree Map"
     },
     {
      "t": "h3",
      "text": "Data Research"
     },
     {
      "t": "gallery",
      "cols": 3,
      "items": [
       {
        "src": "work/a11y-dataviz/data-1.webp"
       },
       {
        "src": "work/a11y-dataviz/data-2.webp"
       },
       {
        "src": "work/a11y-dataviz/data-3.webp"
       }
      ]
     }
    ]
   },
   {
    "id": "process",
    "title": "Design Process",
    "nav": "Process",
    "blocks": [
     {
      "t": "film",
      "id": "dv-proc",
      "label": "design process images",
      "frames": [
       {
        "src": "work/a11y-dataviz/proc-1.webp",
        "ar": 1.3689,
        "kicker": "Design Process",
        "title": "Iteration 01",
        "alt": "Tree map design iteration 1"
       },
       {
        "src": "work/a11y-dataviz/proc-2.webp",
        "ar": 1.5552,
        "kicker": "Design Process",
        "title": "Iteration 02",
        "alt": "Tree map design iteration 2"
       },
       {
        "src": "work/a11y-dataviz/proc-3.webp",
        "ar": 2.5126,
        "kicker": "Design Process",
        "title": "Iteration 03",
        "alt": "Tree map design iteration 3"
       },
       {
        "src": "work/a11y-dataviz/proc-4.webp",
        "ar": 1.5552,
        "kicker": "Design Process",
        "title": "Iteration 04",
        "alt": "Tree map design iteration 4"
       }
      ]
     },
     {
      "t": "h3",
      "text": "Color Analysis"
     },
     {
      "t": "img",
      "src": "work/a11y-dataviz/colors.webp",
      "caption": "People with CVI may have unique preferences for colours. They may choose to focus on bright, high-contrast colours that stand out to them."
     }
    ]
   },
   {
    "id": "final",
    "title": "Final Design",
    "nav": "Solution",
    "blocks": [
     {
      "t": "img",
      "src": "work/a11y-dataviz/final.webp",
      "caption": "Final design"
     },
     {
      "t": "keys",
      "title": "Tree map navigation rules",
      "rows": [
       {
        "label": "To enter data viz from the drop down menu",
        "keys": [
         "TAB"
        ]
       },
       {
        "label": "To enter the first genre category",
        "keys": [
         "TAB"
        ]
       },
       {
        "label": "To enter from genre to song",
        "keys": [
         "ENTER",
         "or",
         "RETURN"
        ]
       },
       {
        "label": "Within a category (arrow keys)",
        "keys": [
         "▲",
         "▼",
         "◀",
         "▶"
        ]
       },
       {
        "label": "To get to know the overall stream number",
        "keys": [
         "SHIFT",
         "+",
         "M"
        ]
       },
       {
        "label": "To get to know the abbreviated stream number",
        "keys": [
         "SHIFT",
         "+",
         "L"
        ]
       },
       {
        "label": "To enter into the dropdown menu",
        "keys": [
         "ENTER",
         "or",
         "RETURN"
        ]
       },
       {
        "label": "To skip forward a category",
        "keys": [
         "OPTION",
         "+",
         "▶"
        ]
       },
       {
        "label": "To skip back a category",
        "keys": [
         "OPTION",
         "+",
         "◀"
        ]
       },
       {
        "label": "If at the very end, it would take you to the beginning of the loop (i.e. Pop - Brazilian Funk)",
        "keys": [
         "OPTION",
         "+",
         "▶"
        ]
       },
       {
        "label": "If at the very beginning, it would take you to the end of the loop (i.e. Brazilian Funk - Pop)",
        "keys": [
         "OPTION",
         "+",
         "◀"
        ]
       },
       {
        "label": "To navigate through the dropdown menu",
        "keys": [
         "TAB"
        ]
       },
       {
        "label": "To select an artist from the dropdown menu",
        "keys": [
         "ENTER",
         "or",
         "RETURN"
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "video",
    "title": "Final Prototype Video",
    "nav": "Video",
    "blocks": [
     {
      "t": "avideo",
      "src": "work/a11y-dataviz/final.mp4",
      "title": "The final tree map with voice-over and sounds"
     }
    ]
   },
   {
    "id": "sounds",
    "title": "Sounds",
    "nav": "Sounds",
    "blocks": [
     {
      "t": "sounds",
      "groups": [
       {
        "title": "Alert sound",
        "text": "Played when you navigate to another genre category. Seven options were tested with users.",
        "items": [
         {
          "id": "1KQ4lGOum3NSFaazrCO8dgPygsIaEPo-D",
          "name": "Sound 1",
          "src": "work/a11y-dataviz/sounds/s1.mp3"
         },
         {
          "id": "1IauNjjoTxnaRcdnMbvGi3buryIrLcp2C",
          "name": "Sound 2",
          "src": "work/a11y-dataviz/sounds/s2.mp3"
         },
         {
          "id": "1zceU_1-XHRBNUfb_3gjpBjpEqxHJie4e",
          "name": "Sound 3",
          "src": "work/a11y-dataviz/sounds/s3.mp3"
         },
         {
          "id": "1SwmvC-U06K7iajnRpiX2EGe5IAKsw03b",
          "name": "Sound 4",
          "src": "work/a11y-dataviz/sounds/s4.mp3"
         },
         {
          "id": "1B55BRbyg4kV_ECyK_H0GaP1P58ylejUk",
          "name": "Sound 5",
          "src": "work/a11y-dataviz/sounds/s5.mp3"
         },
         {
          "id": "11jiqlPIngeIKLTpSlyBqf-7Yu5rOaBbE",
          "name": "Sound 6",
          "src": "work/a11y-dataviz/sounds/s6.mp3"
         },
         {
          "id": "1C_XgA2IFOR-0OJ2ruBXcJwupaWdAUjyH",
          "name": "Sound 7",
          "chosen": true,
          "src": "work/a11y-dataviz/sounds/s7.mp3"
         }
        ]
       },
       {
        "title": "Buzz sound",
        "text": "Played when a user tries to navigate to places where you cannot go.",
        "items": [
         {
          "id": "10hVAdBTgimqmSIFKsBmnajIU4pQY76Hr",
          "name": "Buzz",
          "chosen": true,
          "src": "work/a11y-dataviz/sounds/buzz.mp3"
         }
        ]
       }
      ]
     },
     {
      "t": "h3",
      "text": "Sound User Testing"
     },
     {
      "t": "p",
      "text": "Conducted user testing through Google forms. Questions asked:"
     },
     {
      "t": "list",
      "items": [
       "How clear is this sound in indicating a change? Scale 1 - 5 (Unclear - Clear)",
       "Was it too subtle, too loud, or just right?",
       "How pleasant or unpleasant is this sound? Scale 1 - 5 (Unpleasant - Pleasant)",
       "Does the sound feel distracting?",
       "Does this sound give you a sense of moving forward, backward, or just a change?"
      ]
     },
     {
      "t": "p",
      "text": "Based on the result we went ahead with Sound 7."
     },
     {
      "t": "film",
      "id": "dv-test",
      "label": "sound testing results",
      "frames": [
       {
        "src": "work/a11y-dataviz/test-1.webp",
        "ar": 1.8298,
        "kicker": "Sound user testing",
        "title": "Responses 01",
        "alt": "Google Forms results chart 1"
       },
       {
        "src": "work/a11y-dataviz/test-2.webp",
        "ar": 2.0855,
        "kicker": "Sound user testing",
        "title": "Responses 02",
        "alt": "Google Forms results chart 2"
       },
       {
        "src": "work/a11y-dataviz/test-3.webp",
        "ar": 1.8744,
        "kicker": "Sound user testing",
        "title": "Responses 03",
        "alt": "Google Forms results chart 3"
       },
       {
        "src": "work/a11y-dataviz/test-4.webp",
        "ar": 1.8709,
        "kicker": "Sound user testing",
        "title": "Responses 04",
        "alt": "Google Forms results chart 4"
       },
       {
        "src": "work/a11y-dataviz/test-5.webp",
        "ar": 1.9493,
        "kicker": "Sound user testing",
        "title": "Responses 05",
        "alt": "Google Forms results chart 5"
       }
      ]
     }
    ]
   },
   {
    "id": "future",
    "title": "Future Research/Possibilities",
    "nav": "Next",
    "blocks": [
     {
      "t": "list",
      "items": [
       "Evaluate AI voice’s (used to describe the map) clarity, tone, and speed through user testing.",
       "Conduct usability testing with blind users and individuals with CVI.",
       "Test whether chosen color coding improve’s visibility and comprehension.",
       "Experimenting with different genre specific instrument sounds for navigation."
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "a11y-chowka",
  "group": "accessibility",
  "title": "Gamechanger: Chowka Bara",
  "subtitle": "Redesigning a 2,000 year old Indian board game for players with Retinitis Pigmentosa",
  "tags": [
   "Accessible Design",
   "Game Design",
   "Physical Prototype"
  ],
  "hook": "A board game made for touch.",
  "summary": "With Diya Franklin and Swatik, I redesigned Chowka Bara, a traditional Indian race game often considered a precursor to Ludo, for players with Retinitis Pigmentosa: raised zones, magnetic tiles, engraved shapes, high-contrast colours and tokens you can tell apart by their silhouettes.",
  "thumb": "work/a11y-chowka/thumb.webp",
  "cover": "work/a11y-chowka/thumb.webp",
  "type": "Accessibility · Game",
  "year": "2026",
  "color": "sage",
  "cardTags": [
   "Accessibility",
   "Game",
   "Prototype"
  ],
  "meta": {
   "Team": "Diya Franklin, Tushita Kaul, Swatik",
   "Course": "GD 575 · Accessible Design",
   "Focus": "Retinitis Pigmentosa",
   "Output": "Revised board, tokens, rules and a physical prototype"
  },
  "sections": [
   {
    "id": "what",
    "title": "What is Chowka Bara?",
    "nav": "The game",
    "blocks": [
     {
      "t": "p",
      "text": "Chowka Bara is a 2,000 year old traditional Indian 4 player strategy race game played on a grid, often considered a precursor to Ludo."
     },
     {
      "t": "p",
      "text": "Players use 4 cowrie shells to move 4 tokens per person, aiming to move from the outer edge to the center (\"home\"). It involves capturing opponents’ pieces to move inward."
     },
     {
      "t": "quote",
      "label": "The name",
      "text": "CHOWKA BARA - chauka (4), bara (8)"
     },
     {
      "t": "gallery",
      "cols": 2,
      "items": [
       {
        "src": "work/a11y-chowka/board.webp",
        "caption": "The board"
       },
       {
        "src": "work/a11y-chowka/cowries.webp",
        "caption": "Cowrie shells"
       }
      ]
     }
    ]
   },
   {
    "id": "history",
    "title": "History of Chowka Bara",
    "nav": "History",
    "blocks": [
     {
      "t": "p",
      "text": "Chowka Bara is a traditional Indian race board game, often considered a precursor to modern Ludo, with origins dating back over 2,300 years to ancient India with roots potentially tracing back to the time of the Mahabharata, one of the oldest ancient texts in the world."
     },
     {
      "t": "p",
      "text": "Historically used to train children in mathematical skills, strategy, and patience."
     },
     {
      "t": "p",
      "text": "The game’s popularity declined during the colonial era, replaced by Western games like Ludo, but it has maintained a place in rural areas and is seeing a resurgence in popularity."
     },
     {
      "t": "img",
      "src": "work/a11y-chowka/history.webp",
      "caption": "Chowka Bara drawn in chalk on the floor"
     }
    ]
   },
   {
    "id": "rules",
    "title": "Rules: Current",
    "nav": "Rules",
    "blocks": [
     {
      "t": "list",
      "ordered": true,
      "items": [
       "A player casts the shells to determine the number of square their pawns can move. If a player has cast 1, 2 or 3, then they need to choose one of their pawns and move it that many squares along the path designated for that player. If a player has cast either a 4 or an 8, the player will have another turn to cast the dice.",
       "If they play an 8, they can move 2 coins or even a single one by 4 and 4 turns for each coin to make up to 8 or just play an 8.",
       "If your token lands exactly on a square where an opponent’s token is standing, the opponent’s token is cut. When cut, removed from board and goes back to the starting area.",
       "A dead token is simply a token that was cut by an opponent. When your token is cut, it becomes dead (out of the board). It stays in the starting area until it re-enters the game.",
       "Some throws allow you to bring back tokens that were cut earlier. Chamma (4) → bring back 1 dead token. Ashta (8) → bring back 2 dead tokens.",
       "4 cowries upwards - Move 2 tokens to board, 8 cowries downwards - Move 4 tokens to board."
      ]
     }
    ]
   },
   {
    "id": "persona",
    "title": "Persona",
    "nav": "Persona",
    "blocks": [
     {
      "t": "persona2",
      "avatar": "work/a11y-chowka/rachael.webp",
      "name": "Rachael McKinley",
      "bio": "A 53-year-old mom. She typically uses a smart phone to access information online. Owns and uses an Apple Watch, as well.",
      "facts": [
       [
        "Occupation",
        "Software Engineer"
       ]
      ],
      "condLabel": "Eye condition",
      "condition": "Retinitis Pigmentosa and dry macular degeneration",
      "signs": [
       "Loss of peripheral & night vision",
       "Blurred vision, reduced color perception, reduced ability to read low contrast images",
       "Can see some details in small area of usable vision near the middle of visual field"
      ],
      "image": "work/a11y-chowka/eye.webp",
      "imageAlt": "A diagram of the eye showing the cornea, pupil, lens and retina",
      "note": "“Retinitis pigmentosa (RP) is a group of rare, genetic disorders that involve a breakdown and loss of cells in the retina—which is the light sensitive tissue that lines the back of the eye. Common symptoms include difficulty seeing at night and a loss of side (peripheral) vision...The retina is the light-sensitive tissue at the back of the eye that contains photoreceptors and other cell types.”",
      "source": "https://nei.nih.gov/health/pigmentosa/pigmentosa_facts"
     },
     {
      "t": "h3",
      "text": "Vision"
     },
     {
      "t": "gallery",
      "cols": 2,
      "items": [
       {
        "src": "work/a11y-chowka/vision.webp",
        "caption": "Normal vision and Retinitis Pigmentosa"
       },
       {
        "src": "work/a11y-chowka/blur.webp",
        "caption": "Blurred vision"
       }
      ]
     }
    ]
   },
   {
    "id": "research",
    "title": "Research Process",
    "nav": "Research",
    "blocks": [
     {
      "t": "img",
      "src": "work/a11y-chowka/research.webp",
      "caption": "Research process"
     }
    ]
   },
   {
    "id": "revised",
    "title": "Revised Game",
    "nav": "Solution",
    "blocks": [
     {
      "t": "list",
      "items": [
       "Inner square raised from outer square showing the differentiation of zones and also preventing them from entering the inner zone unintentionally.",
       "Magnetic tiles to secure pawns in place and avoid knocking them off the board.",
       "Rounded corners in each edge of the outer zone corner turns.",
       "Set boundary for the board to avoid going out of game area.",
       "Engraving of each shape on tile for their entry points.",
       "X engraving on the starting/safe zones of each pawn.",
       "High contrast colors used."
      ]
     },
     {
      "t": "img",
      "src": "work/a11y-chowka/revised-board.webp",
      "caption": "The revised board"
     },
     {
      "t": "h3",
      "text": "Revised Game Token"
     },
     {
      "t": "p",
      "text": "The shapes on the heads of the coins improve accessibility because players can identify pieces by their distinct silhouettes rather than relying only on color. This makes the game easier to navigate for players with Retinitis Pigmentosa who may have difficulty distinguishing colors or fine visual details."
     },
     {
      "t": "img",
      "src": "work/a11y-chowka/tokens.webp",
      "caption": "Four tokens, four silhouettes"
     }
    ]
   },
   {
    "id": "newrules",
    "title": "Rules: Revised",
    "nav": "New rules",
    "blocks": [
     {
      "t": "list",
      "ordered": true,
      "items": [
       "The game begins only by playing an 4 or 8 on the dice. You need to play a 4 or 8 to enter each pawn into the board.",
       "The game is in such a way that, the outer zone moves in the anti-clockwise direction and the inner zone moves in the clockwise direction.",
       "The X is the safe zone for all players and the starting point for each player of the game.",
       "If your token lands exactly on a tile where an opponent’s token is standing, the opponents token is cut, and when cut the opponent player goes back to the starting position.",
       "The entry tiles to the inner zone are different for each player and are to the left of the player’s house.",
       "The centre of the board tile is the winning point."
      ]
     }
    ]
   },
   {
    "id": "prototype",
    "title": "Final Prototype",
    "nav": "Prototype",
    "blocks": [
     {
      "t": "photos",
      "items": [
       {
        "src": "work/a11y-chowka/proto-2.webp",
        "alt": "The white 3D printed board with raised tiles, held in a hand",
        "caption": "The final prototype"
       },
       {
        "src": "work/a11y-chowka/proto-1.webp",
        "alt": "The prototype board held up outdoors at night",
        "caption": "Raised inner zone and engraved tiles"
       },
       {
        "src": "work/a11y-chowka/pawns.webp",
        "alt": "Eight white 3D printed pawns in four shapes: square, round, pointed and star tops",
        "caption": "The pawns we 3D printed for the board"
       }
      ]
     }
    ]
   }
  ]
 }
];
