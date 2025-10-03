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