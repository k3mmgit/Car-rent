document.getElementById("totalCars").textContent = 120;
document.getElementById("availableCars").textContent = 86;
document.getElementById("totalCustomers").textContent = 340;
document.getElementById("revenue").textContent = "$12,500";

// chart data
const label = ['January', 'February', 'March', 'April', 'May', 'June'];
const revenueData = [2000, 3000, 2500, 4000, 3500, 4500];

const bookingData = [15, 25, 20, 35, 30, 40];

const revenueChart = new Chart(document.getElementById('revenueChart'), {
    type: 'line',
    data: {
        labels: label,
        datasets: [{
            label: 'Revenue',
            data: revenueData,
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

const bookingChart = new Chart(document.getElementById('bookingChart'), {
    type: 'bar',
    data: {
        labels: label,
        datasets: [{
            label: 'Bookings',
            data: bookingData,
            backgroundColor: 'rgba(153, 102, 255, 0.2)',
            borderColor: 'rgba(153, 102, 255, 1)',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

const recentBookings = document.getElementById("recentBookings");

const bookings = [
  { customer: "John Doe", car: "Toyota Camry", date: "2024-06-01", status: "Completed" },
  { customer: "Jane Smith", car: "Honda Accord", date: "2024-06-02", status: "Pending" },
  { customer: "Bob Johnson", car: "Ford Mustang", date: "2024-06-03", status: "Cancelled" },
  { customer: "Alice Brown", car: "Chevrolet Malibu", date: "2024-06-04", status: "Completed" },
  { customer: "Charlie Davis", car: "Nissan Altima", date: "2024-06-05", status: "Pending" }
];

bookings.forEach(booking => {
  const row = recentBookings.insertRow();

  row.insertCell(0).textContent = booking.customer;
  row.insertCell(1).textContent = booking.car;
  row.insertCell(2).textContent = booking.date;
  row.insertCell(3).textContent = booking.status;
});


//logout
document.addEventListener("DOMContentLoaded", function () {
  const logoutBtn = document.querySelector(".logout");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      // xoá trạng thái đăng nhập
      localStorage.removeItem("isLogin");
      localStorage.removeItem("user");

      // chuyển về trang login
      window.location.href = "adminlogin.html";
    });
  }
});