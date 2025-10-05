function sellProduct() {
    let name = getSelected(sellProductNameSelect)
    let pcPrice = getSelected(sellProductPriceSelect) || sellProductPrice.value
    let fullPrice = sellProductFullPrice.value
    let count = sellProductCount.value
    let comment = sellProductComment.value

    if (!name || !pcPrice || !fullPrice || !count || !comment) return customAlert("Hiba!", "Kérlek minden mezőt tölts ki!", "error")
    if (isNaN(pcPrice) || isNaN(count) || isNaN(fullPrice)) return customAlert("Hiba!", "Kérlek számok helyére számot írj!", "error")

    let sell = {
        name,
        count,
        pcPrice,
        fullPrice,
        comment
    }

    customAlert("Siker!", "Sikeres rögzítés!", "correct")
}