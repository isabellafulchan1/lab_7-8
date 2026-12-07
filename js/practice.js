// PART A: Warm-up page (practice.html).
const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables and a template string.
const name = "Isabella";
const city = "Mississauga";
let visits = 0;
visits += 1;
show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// Task 2: Return the ticket type based on age.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Display the number of places, the last place and all five places.
const places = ["Toronto", "Mississauga", "Ottawa", "Montreal", "Vancouver"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}

// Task 4: Create four menu objects and display their prices.
const cafeItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Fruit Cup", category: "Snacks", price: 5 },
  { title: "Chicken Wrap", category: "Meals", price: 8 }
];
for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Add the price of every item and return the total.
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;
}
show(`Total price: $${totalPrice(cafeItems)}`);
