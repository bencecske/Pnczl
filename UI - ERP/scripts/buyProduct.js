function buyNewProduct() {
    let name = buyNewProductName.value;
    let fullPrice = buyNewProductFullPrice.value;
    let pcPrice = buyNewProductPrice.value;
    let count = buyNewProductCount.value;
    let tags = document.querySelectorAll(".buyTag")
    let tagValues = []
    tags.forEach(tag => {
        tagValues.push(tag.innerText)
    })

    if (tagValues == "") tagValues = null

    if (!name || !fullPrice || !count || !pcPrice) return customAlert("Hiba!", "Kérlek minden mezőt tölts ki!", "error")
    if (isNaN(fullPrice) || isNaN(count) || isNaN(pcPrice)) return customAlert("Hiba!", "Kérlek számok helyén számokat adj meg!", "error");

    addProductToList(name, fullPrice, pcPrice, count, tagValues);
}

function buyExistProduct() {
    let name = getSelected(buyExistProductNameSelect);
    let fullPrice = buyExistProductFullPrice.value;
    let pcPrice = buyExistProductPrice.value;
    let count = buyExistProductCount.value;

    if (!name || !fullPrice || !count || !pcPrice) return customAlert("Hiba!", "Kérlek minden mezőt tölts ki!", "error")
    if (isNaN(fullPrice) || isNaN(count) || isNaN(pcPrice)) return customAlert("Hiba!", "Kérlek számok helyén számokat adj meg!", "error");

    addProductToList(name, fullPrice, pcPrice, count, null);
}

function addNewProductTag() {
    let tagContent = buyNewProductTagPrice.value
    loadElement(productTag, buyNewProductSellPrices)
    let tags = document.querySelectorAll(".buyTag")
    let newTag = document.getElementById("newProductTag")
    newTag.id = "buyTag" + tags.length
    newTag.innerText = tagContent
}

function addProductToList(name, price, pcPrice, count, tags) {
    let buy = {
        name,
        price,
        count,
        ...(tags ? { tags } : {}),
        fullPrice: price,
        pcPrice: pcPrice
    };

    saveFile("Pnczl", JSON.stringify(buy))
    
    customAlert("Siker!", "Vásárlás sikeresen rögzítve!", "correct");
}