// LOGIN
document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  if (result.token) {
  localStorage.setItem("token", result.token);
  localStorage.setItem("user", JSON.stringify(result.user));

  alert("Login successful");

  
  if (result.user.role === "tailor") {

    const res = await fetch(`http://localhost:5000/api/tailor/check/${result.user.id}`);
    const data = await res.json();

    if (data.exists) {
      window.location.href = "tailor-dashboard.html";  
    } else {
      window.location.href = "tailor-profile.html";   
    }

  } else {
    window.location.href = "dashboard.html";
  }
}
});


document.getElementById("registerForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
    role: document.getElementById("role").value
  };

  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  alert(result.message);


  if (res.ok) {
    window.location.href = "login.html";
  }
});

