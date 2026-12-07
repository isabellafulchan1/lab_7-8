// ChatGPT was used to assist with code cleanup,
// and testing, and as a tutoring resource to help me better
// understand JavaScript concepts and their application.

// PART B: Change the page.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe | Food and Drinks";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Hide or show the welcome note and update the button state.
function toggleNote() {
  const isHidden = note.classList.toggle("d-none");
  if (isHidden) {
    noteBtn.textContent = "Show note";
  } else {
    noteBtn.textContent = "Hide note";
  }
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
}
noteBtn.addEventListener("click", toggleNote);

const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;

// Switch between light and dark themes and update the button state.
function toggleTheme() {
  if (html.getAttribute("data-bs-theme") === "light") {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  }
}
themeBtn.addEventListener("click", toggleTheme);

// PART C: Cards from the array.
// Return the correct price label for each menu item.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

// Return the HTML for a single menu card.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button" class="btn-outline theme-primary save-btn"
            data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>`;
}

const tourList = document.querySelector("#tourList");
const count = document.querySelector("#count");
const savedCount = document.querySelector("#savedCount");

tourList.innerHTML = items.map(cardHTML).join("");
count.textContent = `${items.length} menu items`;
savedCount.parentElement.setAttribute("role", "status");

// Handle all Save buttons with one listener on the card container.
function toggleSave(event) {
  const button = event.target.closest(".save-btn");
  if (!button) {
    return;
  }

  const isSaved = button.classList.toggle("is-saved");
  if (isSaved) {
    button.textContent = "Saved";
  } else {
    button.textContent = "Save";
  }
  button.setAttribute("aria-pressed", String(isSaved));
  savedCount.textContent = tourList.querySelectorAll(".save-btn.is-saved").length;
}
tourList.addEventListener("click", toggleSave);
