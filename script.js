const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const mealsContainer = document.getElementById("meals-container");
const statusMsg = document.getElementById("status-msg");

const API_BASE = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

async function fetchMeals(query) {
  statusMsg.textContent = "Loading meals...";
  mealsContainer.innerHTML = "";

  try {
    const response = await fetch(`${API_BASE}${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error("Failed to fetch data from MealDB API.");
    }

    const data = await response.json();

    if (!data.meals) {
      statusMsg.textContent = `No meals found for "${query}". Try another keyword.`;
      return;
    }

    // Requirement #5: Show only the first 5 results from the API result
    const topFiveMeals = data.meals.slice(0, 5);

    statusMsg.textContent = `Showing top ${topFiveMeals.length} result(s) for "${query}"`;
    renderMeals(topFiveMeals);
  } catch (error) {
    statusMsg.textContent = "Something went wrong while fetching meals. Please try again.";
    console.error(error);
  }
}

function renderMeals(meals) {
  mealsContainer.innerHTML = "";

  meals.forEach((meal) => {
    const card = document.createElement("div");
    card.className = "meal-card";

    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <div class="meal-info">
        <h3>${meal.strMeal}</h3>
        <p class="meal-meta">
          <strong>Category:</strong> ${meal.strCategory || "N/A"}<br />
          <strong>Area:</strong> ${meal.strArea || "N/A"}
        </p>
      </div>
    `;

    mealsContainer.appendChild(card);
  });
}

// Form submit event (handles both clicking Search button and pressing Enter)
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = searchInput.value.trim();
  if (query) {
    fetchMeals(query);
  }
});

// Load initial sample meals on page load so the page isn't empty
window.addEventListener("DOMContentLoaded", () => {
  fetchMeals("chicken");
});