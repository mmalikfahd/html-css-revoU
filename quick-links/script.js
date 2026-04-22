let links = JSON.parse(localStorage.getItem("links")) || [];

const linkList = document.getElementById("linkList");
const body = document.body;

// Load mode
let savedMode = localStorage.getItem("mode") || "light";
body.classList.add(savedMode);

// Render
function renderLinks() {
  linkList.innerHTML = "";

  // 🔃 Sort A-Z
  links.sort((a, b) => a.name.localeCompare(b.name));

  links.forEach((link, index) => {
    const li = document.createElement("li");

    const a = document.createElement("a");
    a.href = link.url;
    a.target = "_blank";
    a.textContent = link.name;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete";

    delBtn.onclick = () => {
      links.splice(index, 1);
      saveLinks();
    };

    li.appendChild(a);
    li.appendChild(delBtn);

    linkList.appendChild(li);
  });
}

// Add
function addLink() {
  const name = document.getElementById("nameInput").value.trim();
  let url = document.getElementById("urlInput").value.trim();

  if (!name || !url) return;

  // Auto add https
  if (!url.startsWith("http")) {
    url = "https://" + url;
  }

  // 🚫 Prevent duplicate
  const exists = links.some(
    l => l.name.toLowerCase() === name.toLowerCase()
  );

  if (exists) {
    alert("Link already exists!");
    return;
  }

  links.push({ name, url });

  document.getElementById("nameInput").value = "";
  document.getElementById("urlInput").value = "";

  saveLinks();
}

// Save
function saveLinks() {
  localStorage.setItem("links", JSON.stringify(links));
  renderLinks();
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

// Init
renderLinks();