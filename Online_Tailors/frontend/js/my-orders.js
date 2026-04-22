const user = JSON.parse(localStorage.getItem("user"));

//Protect page
if (!user || user.role !== "customer") {
  window.location.href = "login.html";
}

// Show name
document.getElementById("username").innerText = user.name;

// Load Orders
async function loadOrders() {
  const res = await fetch(`http://localhost:5000/api/orders/customer/${user.id}`);
  const data = await res.json();

  const container = document.getElementById("orders");
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "<p>No orders yet</p>";
    return;
  }

  data.forEach(order => {
    container.innerHTML += `
      <div class="card">
        <h3>${order.category}</h3>
        <p><strong>Tailor:</strong> ${order.tailor_name}</p>
        <p><strong>Description:</strong> ${order.description}</p>
        <p><strong>Status:</strong> ${order.status}</p>
      </div>
    `;
  });
}

//Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

loadOrders();