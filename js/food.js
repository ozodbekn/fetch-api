function fetchData(endpoint, callback) {
  const promise = fetch(`https://dummyjson.com${endpoint}`);
  promise
    .then((response) => {
      if (!response.ok) {
        throw new Error("Somesing wents wrong");
      }
      return response.json();
    })
    .then((res) => {
      callback(res);
    })
    .catch((err) => {
      console.log(err);
    })
    .finally();
}
fetchData("/recipes", createFood);
const foodWrapperEl = document.querySelector(".food-wrapper");
function createFood(data) {
  data?.recipes?.forEach((item) => {
    const cardEl = document.createElement("div");
    cardEl.className = "food-card";

    cardEl.innerHTML = `
                    <div class="food-card">
                <div class="food-card__image">
                    <img loading="lazy" src="${item.image}" alt="">
                </div>
                <div class="food-card__body">
                    <h3>${item.name}</h3>
                    <p>${item.caloriesPerServing} Kcal</p>
                </div>
            </div>
        `;
    foodWrapperEl.appendChild(cardEl);
  });
}
