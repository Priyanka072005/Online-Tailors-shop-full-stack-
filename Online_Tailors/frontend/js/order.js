document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const user = JSON.parse(localStorage.getItem("user"));
  const tailorId = localStorage.getItem("selectedTailor");

  const category = document.getElementById("category").value;
  const description = document.getElementById("description").value;

  const data = {
    customer_id: user.id,
    tailor_id: tailorId,
    category,
    description
  };

  try {
    const res = await fetch("http://localhost:5000/api/orders/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    alert(result.message);

   
    window.location.href = "dashboard.html";

  } catch (err) {
    console.log(err);
  }
});