// Reviews shown on each city page. Edit a city's entry to change only that page.
// Add "stars" to a rating if it is not 5 out of 5.
const featured = {
  quote: "Thank you Arya Display Rack, good behaviour and best material.",
  name: "Vineet Mishra",
  product: "Supermarket Display Rack",
  place: "New Delhi",
};

const ratings = [
  { name: "Sanjib Debbarma", product: "Supermarket Display Rack", place: "Sonamura, Tripura" },
  { name: "Sudip Chowdhury", product: "Grocery Store Rack", place: "Bardhaman, West Bengal" },
  { name: "Santosh", product: "Wall Display Racks", place: "Talegaon Dabhade, Maharashtra" },
];

export const cityReviews = {
  delhi: { featured, ratings },
  noida: { featured, ratings },
  ghaziabad: { featured, ratings },
  gurgaon: {
    "title": "What Our Customers Say About Us",
    "intro": "We value the trust of businesses that choose Arya Insulation for their retail display and storage requirements.",
    "showScore": false,
    "featured": {
      "quote": "Thank you Arya Display Rack, good behaviour and best material.",
      "name": "Vineet Mishra",
      "place": "New Delhi"
    },
    "ratings": [
      {
        "name": "Sanjib Debbarma",
        "place": "Tripura",
        "text": "Rated 5 out of 5 for the Grocery Store Rack."
      },
      {
        "name": "Sudip Chowdhury",
        "place": "West Bengal",
        "text": "Rated 5 out of 5 for the Wall Display Racks."
      },
      {
        "name": "Santosh",
        "place": "Maharashtra",
        "text": "Rated 5 out of 5 for the retail display rack experience."
      }
    ]
  },
};
