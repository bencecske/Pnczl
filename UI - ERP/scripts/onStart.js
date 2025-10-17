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
    clearClass(toMain, MainPage, getBtnText(toMain))
  })

  toPage1.addEventListener("click", () => {
    clearClass(toPage1, Page1, getBtnText(toPage1))
  })

  toPage2.addEventListener("click", () => {
    clearClass(toPage2, Page2, getBtnText(toPage2))
  })

  toPage3.addEventListener("click", () => {
    clearClass(toPage3, Page3, getBtnText(toPage3))
  })

  toPage4.addEventListener("click", () => {
    clearClass(toPage4, Page4, getBtnText(toPage4))
  })

  toSettings.addEventListener("click", () => {
    clearClass(toSettings, SettingsPage, getBtnText(toSettings))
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

  buyNewProductPrice.addEventListener("input", (e) => {
    calcOtherPrice("new", "pc", e)
  })

  buyNewProductFullPrice.addEventListener("input", (e) => {
    calcOtherPrice("new", "full", e)
  })

  buyNewProductCount.addEventListener("input", (e) => {
    calcOtherPrice("new", "count", e)
  })

  buyExistProductPrice.addEventListener("input", (e) => {
    calcOtherPrice("exist", "pc", e)
  })

  buyExistProductFullPrice.addEventListener("input", (e) => {
    calcOtherPrice("exist", "full", e)
  })

  buyExistProductCount.addEventListener("input", (e) => {
    calcOtherPrice("exist", "count", e)
  }) 

  sellProductBtn.addEventListener("click", () => {  
    sellProduct()
  })

  sellProductPrice.addEventListener("input", (e) => {
    calcOtherPrice("sell", "pc", e)
  })

  sellProductFullPrice.addEventListener("input", (e) => {
    calcOtherPrice("sell", "full", e)
  })

  sellProductCount.addEventListener("input", (e) => {
    calcOtherPrice("sell", "count", e)
  })
}

loadTheme()
loadProduct()
addEventListeners()