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

function getBtnText(btn) {
  return btn.querySelector("span").innerText;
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

function changeSelect(select, option) {
  if (option.classList.contains("shownOption")) return
  document.querySelectorAll(".option").forEach(element => {
    if (element.parentElement == select) {
      element.classList.remove("shownOption")
    }
  })
  option.classList.add("shownOption")

  if (option.parentElement.id == "sellProductPriceSelect") {
    sellProductPrice.value = Number(getSelected(sellProductPriceSelect)) || 0
    calcOtherPrice("sell", "pc", null)
  }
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

async function customAlert(title, message, code) {
  await loadElement("alert", document.body);

  let shownAlerts = document.querySelectorAll(".alert");
  let alertCount = shownAlerts.length;

  if (alertCount > 1) {
    moveAlerts()
  }

  if (alertCount > 3) {
    shownAlerts[0].remove();

    shownAlerts = document.querySelectorAll(".alert");

    shownAlerts[2].id = "alertBox"

    moveAlerts()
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

function optimizeAlert() {
  document.querySelectorAll(".alert").forEach(alert => {
    alert.addEventListener("click", () => {
      closeAlert(alert);
    })
    setTimeout(() => closeAlert(alert), 5000);
  })
}

function moveAlerts() {
  shownAlerts = document.querySelectorAll(".alert");
  shownAlerts.forEach((alert, index) => {
      const offset = (shownAlerts.length - index - 1) * 25;
      const offset2 = (shownAlerts.length - index - 1) * 3;

      alert.style.transform = `translate(-${offset2}px, ${offset}px)`;
      alert.style.zIndex = 1000 + index;
    });
}

function closeAlert(alert) {
  alert.classList.add("hiddenAlert")

  setTimeout(() => { alert.remove(); moveAlerts() }, 500);
}

async function customMsgBox(title, message) {
  console.log(title, message)
}

function saveFile(name, content) {
  window.electronAPI.saveFile(name + ".json", content);
}

function saveSell(name, content) {
  window.electronAPI.saveSell(name + ".json", content);
}

function calcOtherPrice(type, input, e) {

  if (e) {
    if (isNaN(e.target.value)) {
      e.target.value = e.target.value.slice(0, -1);
      customAlert("Figyelem!", "Ide csak számokat adhatsz meg!", "warning")
    }
  }

  let count
  let full
  let pc
  switch (type) {
    case "exist":
      if (!buyExistProductPrice.value && !buyExistProductFullPrice.value) return
      if (!buyExistProductCount.value) buyExistProductCount.value = 1
      count = buyExistProductCount
      full = buyExistProductFullPrice
      pc = buyExistProductPrice
      break;

    case "sell":
      if (!sellProductPrice.value && !sellProductFullPrice.value && e) return
      if (!sellProductCount.value) sellProductCount.value = 1
      count = sellProductCount
      full = sellProductFullPrice
      pc = sellProductPrice
      break;
  
    default:
      if (!buyNewProductPrice.value && !buyNewProductFullPrice.value) return
      if (!buyNewProductCount.value) buyNewProductCount.value = 1
      count = buyNewProductCount
      full = buyNewProductFullPrice
      pc = buyNewProductPrice
      break;
  }

  switch (input) {
    case "full":
      pc.value = Number(full.value) / Number(count.value)
      break;
  
    default:
      full.value = Number(pc.value) * Number(count.value)
      break;
  }
}