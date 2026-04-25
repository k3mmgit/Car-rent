document.addEventListener("DOMContentLoaded", function () {

  const modal = document.getElementById("carModal");
  const openBtn = document.getElementById("addCarBtn");
  const closeBtn = document.getElementById("closeModalBtn");
  const form = document.getElementById("carForm");
  const tableBody = document.getElementById("carTableBody");
  const searchInput = document.getElementById("searchInput");

  let cars = [];

  // ================= OPEN MODAL =================
  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  // ================= CLOSE MODAL =================
  closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  // click outside modal
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });

  // ================= ADD CAR =================
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const newCar = {
      name: document.getElementById("carName").value,
      brand: document.getElementById("carBrand").value,
      price: document.getElementById("carPrice").value,
      status: "Available"
    };

    cars.push(newCar);
    renderCars();

    form.reset();
    modal.classList.add("hidden");
  });

  // ================= RENDER =================
  function renderCars(list = cars) {
    tableBody.innerHTML = "";

    list.forEach((car, index) => {
      const row = document.createElement("tr");

      row.innerHTML = `
  <td>${car.name}</td>
  <td>${car.brand}</td>
  <td>$${car.price}</td>
  <td>${car.status}</td>
  <td>
    <button class="delete-btn" onclick="deleteCar(${index})">Delete</button>
  </td>
`;

      tableBody.appendChild(row);
    });
  }

  // ================= DELETE =================
  window.deleteCar = function (index) {
    cars.splice(index, 1);
    renderCars();
  };

  // ================= SEARCH =================
  searchInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase();

    const filtered = cars.filter(car =>
      car.name.toLowerCase().includes(keyword) ||
      car.brand.toLowerCase().includes(keyword)
    );

    renderCars(filtered);
  });

});