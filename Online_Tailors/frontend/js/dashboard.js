const user = JSON.parse(localStorage.getItem("user"));


if (!user) {
  window.location.href = "login.html";
}

async function loadTailors() {
  try {
    const res = await fetch("http://localhost:5000/api/tailor/all");

    if (!res.ok) {
      throw new Error("Failed to fetch tailors");
    }

    const data = await res.json();

    const container = document.getElementById("tailors");
    container.innerHTML = "";

    
    if (data.length === 0) {
      container.innerHTML = "<p>No tailors available</p>";
      return;
    }

    data.forEach(t => {
      container.innerHTML += `
        <div class="card">
          <h3>${t.shop_name || "Tailor Shop"}</h3>
          <p><strong>Name:</strong> ${t.name}</p>
          <p><strong>Services:</strong> ${t.services || "N/A"}</p>
          <p><strong>Location:</strong> ${t.location || "N/A"}</p>
          <button onclick="selectTailor(${t.user_id})">Select</button>
        </div>
      `;
    });

  } catch (error) {
    console.error("Error loading tailors:", error);
  }
}

async function filterTailors(service) {
  try {
    const res = await fetch("http://localhost:5000/api/tailor/all");
    const data = await res.json();

    const container = document.getElementById("tailors");
    container.innerHTML = `<h3>${service} Tailors</h3>`;

    // FILTER LOGIC
    const filtered = data.filter(t => {
        if (!t.services) return false;

        const serviceList = t.services.split(",").map(s => s.trim().toLowerCase());

        return serviceList.includes(service.toLowerCase());
    });

    if (filtered.length === 0) {
      container.innerHTML += "<p>No tailors found</p>";
      return;
    }

    // SHOW CARDS
    filtered.forEach(t => {
      container.innerHTML += `
        <div class="card">
          <h3>${t.shop_name}</h3>
          <p><strong>Name:</strong> ${t.name}</p>
          <p><strong>Services:</strong> ${t.services}</p>
          <p><strong>Location:</strong> ${t.location}</p>
          <p><strong>Timing:</strong> ${t.open_time || ""} - ${t.close_time || ""}</p>

          <button onclick="selectTailor(${t.user_id})">Select</button>
        </div>
      `;
    });

  } catch (err) {
    console.log(err);
  }
}


function selectTailor(id) {
  localStorage.setItem("selectedTailor", id);
  window.location.href = "order.html";
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "login.html";
}
function goToOrders() {
  window.location.href = "my-orders.html";
}


if (!user) {
  window.location.href = "login.html";
}

document.getElementById("username").innerText = user.name;

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}