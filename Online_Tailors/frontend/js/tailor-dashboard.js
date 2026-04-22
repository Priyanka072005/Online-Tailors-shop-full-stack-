const user = JSON.parse(localStorage.getItem("user"));

// Protect page
if (!user || user.role !== "tailor") {
  window.location.href = "login.html";
}

//Show name
document.getElementById("username").innerText = user.name;

// Load orders
async function loadOrders() {
  try {
    const res = await fetch(`http://localhost:5000/api/orders/tailor/${user.id}`);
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
          <p><strong>Customer:</strong> ${order.customer_name}</p>
          <p><strong>Description:</strong> ${order.description}</p>
          <p><strong>Status:</strong> ${order.status}</p>

          <button onclick="updateStatus(${order.id}, 'accepted')">Accept</button>
          <button onclick="updateStatus(${order.id}, 'rejected')">Reject</button>
        </div>
      `;
    });

  } catch (err) {
    console.log(err);
  }
}

// Update order status
async function updateStatus(orderId, status) {
  await fetch(`http://localhost:5000/api/orders/update/${orderId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });

  loadOrders(); // refresh
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// Load orders on page load
loadOrders();