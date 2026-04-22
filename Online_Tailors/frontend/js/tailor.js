// Check login
const user = JSON.parse(localStorage.getItem("user"));

if (!user || user.role !== "tailor") {
  window.location.href = "login.html";
}

// Submit form
document.getElementById("tailorForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  //  Get services
  const checked = document.querySelectorAll("input[type=checkbox]:checked");
  let services = [];

  checked.forEach(cb => services.push(cb.value));

  const data = {
    user_id: user.id,
    shop_name: document.getElementById("shop_name").value,
    gender_type: document.getElementById("gender_type").value,
    location: document.getElementById("location").value,
    open_time: document.getElementById("open_time").value,
    close_time: document.getElementById("close_time").value,
    services: services.join(", ")
  };

  try {
    const res = await fetch("http://localhost:5000/api/tailor/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    alert(result.message);

    //redirect after save
    window.location.href = "tailor-dashboard.html";

  } catch (error) {
    console.error("Error:", error);
  }
});