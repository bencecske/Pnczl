function addEventListeneres() {
  document.getElementById("min-btn").addEventListener("click", () => {
    window.electronAPI.windowControl("minimize");
  })

  document.getElementById("max-btn").addEventListener("click", () => {
    window.electronAPI.windowControl("maximize");
  })

  document.getElementById("close-btn").addEventListener("click", () => {
    window.electronAPI.windowControl("close");
  })

  document.getElementById("toMain").addEventListener("click", () => {
    clearClass(toMain, MainPage, toMain.innerText)
  })

  document.getElementById("to1").addEventListener("click", () => {
    clearClass(toPage1, Page1, toPage1.innerText)
  })

  document.getElementById("to2").addEventListener("click", () => {
    clearClass(toPage2, Page2, toPage2.innerText)
  })

  document.getElementById("to3").addEventListener("click", () => {
    clearClass(toPage3, Page3, toPage3.innerText)
  })

  document.getElementById("toSettings").addEventListener("click", () => {
    clearClass(toSettings, SettingsPage, toSettings.innerText)
  })

  document.querySelectorAll(".option").forEach(element => {
  element.addEventListener("click", () => {
    changeSelect(element.parentElement, element)
  })
});
}

loadTheme()
addEventListeneres()