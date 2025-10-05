function clearClass(btn, page, newTitle) {
  let selected = document.getElementsByClassName("selected-nav-btn")
  let shown = document.getElementsByClassName("shownPage")
  for (let i = 0; i < selected.length; i++) {
    selected[i].classList.remove("selected-nav-btn")
  }
  for (let j = 0; j < shown.length; j++) {
    shown[j].classList.remove("shownPage")
  }
  btn.classList.add("selected-nav-btn")
  page.classList.add("shownPage")
  title.innerHTML = newTitle
}

function loadTheme() {
  if (window.localStorage.getItem("theme")) {
    const theme = window.localStorage.getItem("theme")
    root.className = "";
    root.classList.add(theme);
  }
}

document.getElementById("theme").addEventListener("click", () => {
  let current = localStorage.getItem("theme")
  if (!current || current == "light") {
    localStorage.setItem("theme", "dark")
  } else {
    localStorage.setItem("theme", "light")
  }
  loadTheme()
})

function changeSelect(select, option) {
  if (option.classList.contains("shownOption")) return
  document.querySelectorAll(".option").forEach(element => {
    if (element.parentElement == select) {
      element.classList.remove("shownOption")
    }
  })
  option.classList.add("shownOption")
}

async function customAlert(title, message, code) {
  await loadElement("alert", document.body);

  let shownAlerts = document.querySelectorAll(".alert");
  let alertCount = shownAlerts.length;

  if (alertCount > 1) {
    shownAlerts.forEach((alert, index) => {
      let offset = index * 25;
      let offset2 = index * 3;
      alert.style.transform = `translate(-${offset2}px, -${offset}px)`;
      alert.style.zIndex = 1000 + index;
    });
  }

  if (alertCount > 3) {
    shownAlerts[0].remove();

    shownAlerts = document.querySelectorAll(".alert");

    shownAlerts[2].id = "alertBox"

    shownAlerts.forEach((alert, index) => {
      let offset = index * 25;
      let offset2 = index * 3;
      alert.style.transform = `translate(-${offset2}px, -${offset}px)`;
      alert.style.zIndex = 1000 + index;
    });
  }

  const alertBox = document.getElementById("alertBox");
  const alertTitle = document.getElementById("alertTitle");
  const alertContent = document.getElementById("alertContent");

  alertBox.id = "alertBox" + alertCount
  alertTitle.id = "alertTitle" + alertCount
  alertContent.id = "alertContent" + alertCount

  alertBox.classList.add(code);
  alertTitle.innerHTML = title;
  alertContent.innerHTML = message;

  optimizeAlert()
}

async function loadElement(el, parent) {
  let newElement
  if (el != "alert") {
    newElement = el
  } else {
    const load = await fetch("./components/" + el + ".html");
    newElement = await load.text();
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(newElement, "text/html");

  const element = doc.body.firstElementChild;

  (parent || document.body).appendChild(element);
}

function getSelected(select) {
  let options = select.children;
  for (let child of options) {
    if (child.classList.contains("shownOption")) {
      return child.innerText;
    }
  }
  return null;
}

function saveFile(name, content) {
  window.electronAPI.saveFile(name + ".json", content);
}

function optimizeAlert() {
  document.querySelectorAll(".alert").forEach(alert => {
    alert.addEventListener("click", () => {
      closeAlert(alert);
    })
    setTimeout(() => closeAlert(alert), 5000);
  })
}

function closeAlert(alert) {
  alert.remove()

  shownAlerts = document.querySelectorAll(".alert");

  shownAlerts.forEach((alert, index) => {
    let offset = index * 25;
    let offset2 = index * 3;
    alert.style.transform = `translate(-${offset2}px, -${offset}px)`;
    alert.style.zIndex = 1000 + index;
  });
}