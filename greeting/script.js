const body = document.body;

// Load mode
let savedMode = localStorage.getItem("mode") || "light";
body.classList.add(savedMode);

// Save name
function saveName() {
  const name = document.getElementById("nameInput").value;
  if (!name) return;
  localStorage.setItem("username", name);
  updateTime();
}

// Update time + greeting
function updateTime() {
  const now = new Date();
  const hours = now.getHours();

  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  document.getElementById("time").textContent =
    `${hours}:${minutes}:${seconds}`;

  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };

  document.getElementById("date").textContent =
    now.toLocaleDateString('en-US', options);

  let greeting = "";
  if (hours < 12) greeting = "Good Morning";
  else if (hours < 17) greeting = "Good Afternoon";
  else if (hours < 20) greeting = "Good Evening";
  else greeting = "Good Night";

  const name = localStorage.getItem("username") || "Guest";

  document.getElementById("greeting").textContent =
    `${greeting}, ${name} 👋`;
}

// Toggle mode
function toggleMode() {
  if (body.classList.contains("light")) {
    body.classList.replace("light", "dark");
    localStorage.setItem("mode", "dark");
  } else {
    body.classList.replace("dark", "light");
    localStorage.setItem("mode", "light");
  }
}

setInterval(updateTime, 1000);
updateTime();