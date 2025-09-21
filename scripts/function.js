// fletching data for buttons

const allCategories = "https://openapi.programming-hero.com/api/categories";

fetch(allCategories)
  .then((res) => res.json())
  .then((data) => {
    displayCategories(data.categories);
  });

// displaying buttons

const displayCategories = (categories) => {
  const categoriesBox = document.getElementById("catagory-container");
  categories.forEach((element) => {
    const btn = document.createElement("span");
    btn.innerHTML = ` <button id="btn-${element.id}"  onclick="eachCategory( ${element.id})"
    class="mybtn w-full text-left px-4 py-2 rounded-lg
          text-sm justify-start
           hover:bg-green-700 hover:text-white
           whitespace-nowrap
           transition">
    ${element.category_name}
  </button>`;
    categoriesBox.appendChild(btn);
  });
};

const removeActive = () => {
  const activeBtn = document.querySelectorAll(".mybtn");
  console.log(activeBtn);
  activeBtn.forEach((btn) => btn.classList.remove("active"));
};

// fetch each Category

const eachCategory = (id) => {
  spinner(true);
  const eachCategory = `https://openapi.programming-hero.com/api/category/${id}`;

  fetch(eachCategory)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const btnID = document.getElementById(`btn-${id}`);
      btnID.classList.add("active");
      displayAllPlants(data.plants);
    });
};

//fetch all plants

function LoadDisplay() {
  spinner(true);
  const allTree = "https://openapi.programming-hero.com/api/plants";

  fetch(allTree)
    .then((res) => res.json())
    .then((data) => displayAllPlants(data.plants));
}

const loadModal = async (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  const res = await fetch(url);
  const details = await res.json();

  displayDetails(details.plants);
};

const spinner = (status) => {
  if (status === true) {
    document.getElementById("spinner-container").classList.remove("hidden");
    document.getElementById("card-container").classList.add("hidden");
  } else {
    document.getElementById("card-container").classList.remove("hidden");
    document.getElementById("spinner-container").classList.add("hidden");
  }
};

const displayDetails = (details) => {
  const Modal = document.getElementById("details-container");
  Modal.innerHTML = `  <div>
              <h3 class="text-lg font-bold">'${details.name}'</h3>
              <img
                class="rounded-lg h-48 w-full object-cover"
                src="${details.image}"
                alt="${details.name}"
              />
              <h2>
                <span class="text-modal">Categories : </span>
                <span>${details.category}</span>
              </h2>
              <h2>
                <span class="text-modal">Price : </span>
                <span>৳ ${details.price}</span>
              </h2>
              <h2>
                <span class="text-modal">Description : </span>
                <span>${details.description}</span>
              </h2>
            </div>`;
  document.getElementById("my_modal_2").showModal();
};

// display all plants
const displayAllPlants = (plants) => {
  const plantsCard = document.getElementById("card-container");
  plantsCard.innerHTML = "";
  plants.forEach((plant) => {
    const card = document.createElement("div");
    card.innerHTML = `
  <div class="bg-white rounded-2xl shadow-md p-4 flex flex-col">
    <img
      class="rounded-lg h-48 w-full object-cover"
      src="${plant.image}"
      alt="${plant.name}"
    />
    <div class="mt-4 flex flex-col gap-2 flex-grow">
      <h2 onclick="loadModal(${plant.id})" class="font-semibold text-lg">${plant.name}</h2>
      <p class="opacity-80 text-sm leading-relaxed line-clamp-3">
        ${plant.description}
      </p>
      <div class="flex items-center justify-between mt-2">
        <span class="px-3 py-1 bg-[#DCFCE7] text-[#15803D] text-xs rounded-xl">
          ${plant.category}
        </span>
        <span class="font-bold text-lg">৳${plant.price}</span>
      </div>
    </div>
    <button onclick= "addToCart('${plant.name}',${plant.price})"
      class="mt-4 bg-[#15803D] w-full rounded-xl px-4 py-2 text-white text-sm font-medium hover:bg-green-800"
    >
      Add To Cart
    </button>
  </div>
`;

    plantsCard.appendChild(card);
  });
  spinner(false);
};

let totalPrice = 0;
const addToCart = (name, price) => {
  const itemsCart = document.getElementById("item-container");
  const cardItem = document.createElement("div");
  totalPrice += price;
  cardItem.innerHTML = `
    <div
      class="cart-item flex flex-row justify-between my-2 items-center py-2 px-3 bg-[#F0FDF4] rounded-md"
    >
      <div class="flex flex-col gap-1">
        <h2 class="font-semibold text-sm">${name}</h2>
        <h2 class=" font-semibold text-sm opacity-80">৳ ${price} × 1</h2>
      </div>
      <span onclick="removeFromCart(this, ${price})" class="text-red-600 text-lg cursor-pointer"> 
        <i class="fa-solid fa-xmark"></i>
      </span>
    </div>
  `;

  itemsCart.appendChild(cardItem);
  showTotal();
};

const showTotal = () => {
  const cartContainer = document.getElementById("item-container");
  let totalSection = document.getElementById("total-section");

  if (totalPrice > 0) {
    if (!totalSection) {
      totalSection = document.createElement("div");
      totalSection.id = "total-section";
      totalSection.innerHTML = `
        <div class="mt-4 pt-4 border-t border-gray-200">
          <div class="flex justify-between items-center">
            <h3 class="font-semibold text-lg">Total:</h3>
            <span id="total-amount" class="font-bold text-sm ">৳${totalPrice}</span>
          </div>
        </div>
      `;
      cartContainer.parentElement.appendChild(totalSection);
    } else {
      document.getElementById("total-amount").textContent = `৳${totalPrice}`;
    }
  } else {
    if (totalSection) {
      totalSection.remove();
    }
  }
};
const removeFromCart = (element, price) => {
  totalPrice -= price;

  element.parentElement.parentElement.remove();
  showTotal();
};

LoadDisplay();
