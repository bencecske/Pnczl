function addEventListeners() {
  document.getElementById("min-btn").addEventListener("click", () => {
    window.electronAPI.windowControl("minimize");
  })

  document.getElementById("max-btn").addEventListener("click", () => {
    window.electronAPI.windowControl("maximize");
  })

  document.getElementById("close-btn").addEventListener("click", () => {
    window.electronAPI.windowControl("close");
  })

  toMain.addEventListener("click", () => {
    clearClass(toMain, MainPage, toMain.innerText)
  })

  toPage1.addEventListener("click", () => {
    clearClass(toPage1, Page1, toPage1.innerText)
  })

  toPage2.addEventListener("click", () => {
    clearClass(toPage2, Page2, toPage2.innerText)
  })

  toPage3.addEventListener("click", () => {
    clearClass(toPage3, Page3, toPage3.innerText)
  })

  toSettings.addEventListener("click", () => {
    clearClass(toSettings, SettingsPage, toSettings.innerText)
  })

  document.querySelectorAll(".option").forEach(element => {
    element.addEventListener("click", () => {
      changeSelect(element.parentElement, element)
    })
  });

  toSellProduct.addEventListener("click", () => {
    clearClass(toPage1, Page1, toPage1.innerText)
  })

  toBuyProduct.addEventListener("click", () => {
    clearClass(toPage2, Page2, toPage2.innerText)
  })

  buyExistProductBtn.addEventListener("click", () => {
    buyExistProduct();
  })

  buyNewProductBtn.addEventListener("click", () => {
    buyNewProduct();
  })

  buyNewProductAddTag.addEventListener("click", () => {
    addNewProductTag();
  })
}

loadTheme()
addEventListeners()