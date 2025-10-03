function buyNewProduct() {
    let name = buyNewProductName.value;
    let price = buyNewProductFullPrice.value;
    let count = buyNewProductCount.value;
    let tags = document.querySelectorAll(".buyTag")
    let tagValues = []
    tags.forEach(tag => {
        tagValues.push(tag.innerText)
    })

    if (tagValues == "") tagValues = null

    if (!name || !price || !count) return customAlert("Hiba!", "Kérlek minden mezőt tölts ki!", "error")
    if (isNaN(price) || isNaN(count)) return customAlert("Hiba!", "Kérlek számok helyén számokat adj meg!", "error");

    addProductToList(name, price, count, tagValues);
}

function buyExistProduct() {
    let name = getSelected(buyExistProductNameSelect);
    let price = buyExistProductFullPrice.value;
    let count = buyExistProductCount.value;

    if (!name || !price || !count) return customAlert("Hiba!", "Kérlek minden mezőt tölts ki!", "error")
    if (isNaN(price) || isNaN(count)) return customAlert("Hiba!", "Kérlek számok helyén számokat adj meg!", "error");

    addProductToList(name, price, count, null)
}

function addNewProductTag() {
    let tagContent = buyNewProductTagPrice.value
    loadElement(productTag, buyNewProductSellPrices)
    let tags = document.querySelectorAll(".buyTag")
    let newTag = document.getElementById("newProductTag")
    newTag.id = "buyTag" + tags.length
    newTag.innerText = tagContent
}

function addProductToList(name, price, count, tags) {
    let product = {
        name,
        price,
        count,
        ...(tags ? { tags } : {}),
        fullPrice: price * count
    };

    saveFile("Pnczl", JSON.stringify(product))
    
    customAlert("Siker!", "Vásárlás sikeresen rögzítve!", "correct");
}