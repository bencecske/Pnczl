const safeParse = str => parseInt((str || "").replace(/\D/g, ""), 10) || 0;

async function loadJSON() {
    try {
        const allData = await window.electronAPI.loadJSON("Pnczl.json")
        return allData
    } catch (error) {
        console.log(error)
    }
}

async function loadProduct() {
    const allData = await loadJSON();
    const allProducts = allData.products;

    for (let i = 0; i < allProducts.length; i++) {
        const product = allProducts[i];

        const id = product.id;
        const name = product.name;

        await loadElement(productStatListItem, statSells);
        const newSell = statSells.lastElementChild;
        await resetListItemElement(newSell, id, name, "Sell", product.active);

        await loadElement(productStatListItem, statBuys);
        const newBuy = statBuys.lastElementChild;
        await resetListItemElement(newBuy, id, name, "Buy", product.active);

        await loadElement(productProfitListItem, statProfits);
        const newProfit = statProfits.lastElementChild;
        await resetListItemElement(newProfit, id, name, "Profit", product.active);

        await loadElement(newOption, sellProductNameSelect)
        const newSelectOption = sellProductNameSelect.lastElementChild;
        newSelectOption.innerText = name;
        newSelectOption.id = "optionSellProduct" + id;
        optimizeOption(newSelectOption)
        if (newSelectOption === sellProductNameSelect.firstElementChild) {
            newSelectOption.classList.add("shownOption")
            changeTags(newSelectOption.id)
        }
        
        await loadElement(newOption, buyExistProductNameSelect)
        const newSelectOption2 = buyExistProductNameSelect.lastElementChild
        newSelectOption2.innerText = name;
        newSelectOption2.id = "optionBuyExistProduct" + id;
        optimizeOption(newSelectOption2)
        if (newSelectOption2 === buyExistProductNameSelect.firstElementChild) newSelectOption2.classList.add("shownOption")
    }

    await loadSells(allData)
    await loadBuys(allData)
    await loadProfit(allData)
    loadProductList(allProducts)
}

async function resetListItemElement(newListItem, id, name, type, active) {
    if (!newListItem) return;

    if (type == "Profit") {
        const newListItemTitle = newListItem.querySelector("#newProfitListItemName") || newListItem.querySelector("[data-template-name]")

        newListItem.id = type + "Item-" + id;
        if (!active) newListItem.style.display = "none"
        if (newListItemTitle) {
            newListItemTitle.id = type + "ItemTitle" + id;
            newListItemTitle.innerText = "Profit:" + name;
        }

        const count = newListItem.querySelector("#newProfitListItemCount");
        if (count) count.id = type + "Count" + id;
        const worth = newListItem.querySelector("#newProfitListItemWorth");
        if (worth) worth.id = type + "Worth" + id;
        return
    }

    const newListItemTitle = newListItem.querySelector("#newStatListItemName") || newListItem.querySelector("[data-template-name]");

    newListItem.id = type + "Item-" + id;
    if (!active) newListItem.style.display = "none"
    if (newListItemTitle) {
        newListItemTitle.id = type + "ItemTitle" + id;
        newListItemTitle.innerText = name;
    }

    const count = newListItem.querySelector("#newStatListItemCount");
    if (count) count.id = type + "Count-" + id;
    const worth = newListItem.querySelector("#newStatListItemWorth");
    if (worth) worth.id = type + "Worth-" + id;
}

async function loadSells(allData) {
    try {
        const allSells = allData.sells
        let fullSellWorth = 0
        let fullSellCount = 0
    
        for (let i = 0; i < allSells.length; i++) {
            let product = allSells[i].product
            let count = allSells[i].count
            let fullPrice = allSells[i].fullPrice
            let date = allSells[i].date
            
            const soldProductWorth = document.getElementById("SellWorth-" + product)
            const soldProductCount = document.getElementById("SellCount-" + product)
    
            const latestWorth = safeParse(soldProductWorth.innerText)
            const latestCount = safeParse(soldProductCount.innerText)
        
            const newWorth = Number(latestWorth) + Number(fullPrice)
            const newCount = Number(latestCount) + Number(count)
    
            fullSellWorth += Number(fullPrice)
            fullSellCount +=  Number(count)
    
            soldProductWorth.innerText = newWorth.toLocaleString("HU-hu") + " HUF"
            soldProductCount.innerHTML = newCount + " db"
        }

        allSellsWorth.innerText = fullSellWorth.toLocaleString("HU-hu") + " HUF"
        allSellsCount.innerText = fullSellCount + " HUF"
    } catch (error) {
        console.log(error)
    }
}

async function loadBuys(allData) {
    try {
        const allBuys = allData.buys
        let fullBuyWorth = 0
        let fullBuyCount = 0
    
        for (let i = 0; i < allBuys.length; i++) {
            let product = allBuys[i].product
            let count = allBuys[i].count
            let fullPrice = allBuys[i].fullPrice
            let date = allBuys[i].date
            
            const boughtProductWorth = document.getElementById("BuyWorth-" + product)
            const boughtProductCount = document.getElementById("BuyCount-" + product)
    
            const latestWorth = safeParse(boughtProductWorth.innerText)
            const latestCount = safeParse(boughtProductCount.innerText)
    
            const newWorth = Number(latestWorth) + Number(fullPrice)
            const newCount = Number(latestCount) + Number(count)
    
            fullBuyWorth += Number(fullPrice)
            fullBuyCount += Number(count)
    
            boughtProductWorth.innerText = newWorth.toLocaleString("HU-hu") + " HUF"
            boughtProductCount.innerHTML = newCount + " db"
        }
    
        allBuysWorth.innerText = fullBuyWorth.toLocaleString("HU-hu") + " HUF"
        allBuysCount.innerText = fullBuyCount + " db"
    } catch (error) {
        console.log(error)
    }
}

async function loadProfit(allData) {
    const allBuys = safeParse(allBuysWorth.innerText);
    const allSells = safeParse(allSellsWorth.innerText);

    const Profit = allSells - allBuys

    allProfit.innerText = Profit.toLocaleString("HU-hu") + " HUF"

    if (Profit > 20000) allProfitContainer.classList.add("correct")
    if (Profit < 20000) allProfitContainer.classList.add("warning")
    if (Profit < 0) allProfitContainer.classList.add("error")

    const sells = allData.sells;

    let soldProducts = [];

    for (let sell of sells) {
        let existing = soldProducts.find(p => p.product === sell.product);

        if (existing) {
            existing.count += sell.count;
            existing.fullPrice += sell.fullPrice;
        } else {
            soldProducts.push({
                product: sell.product,
                count: sell.count,
                fullPrice: sell.fullPrice
            });
        }
    }
}

function loadProductList(allProducts) {
    for (let i = 0; i < allProducts.length; i++) {
        let product = allProducts[i].id
        let productName = allProducts[i].name
        let productCount = allProducts[i].count

        loadElement(productListItem, productList)

        const listItem = document.getElementById("newProductListItem")
        const listItemName = document.getElementById("newProductName")
        const listItemCount = document.getElementById("newProductCount")
        //const listItemBuyPrice = document.getElementById("newProductBuyPrice")
        //const listItemAvg = document.getElementById("newProductAvgSellPrice")

        listItem.id = "listItem" + product
        listItemName.id = "listItemName" + product
        listItemCount.id = "listItemCount" + product
        //listItemBuyPrice.id = "listItemBuyPrice" + product
        //listItemAvg.id = "listItemAvg" + product

        listItemName.innerText = productName
        listItemCount.innerText = productCount
    }

    const buttons = document.querySelectorAll(".edit, .minus, .delete")

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            productListBtn(btn)
        })
    })
}

function optimizeOption(option) {
    option.addEventListener("click", () => {
        changeSelect(option.parentElement, option)
        changeTags(option.id)
    })
}

async function changeTags(id) {
    if (id.includes("optionSellProduct")) {
        while (sellProductPriceSelect.children.length > 1) {
            sellProductPriceSelect.removeChild(sellProductPriceSelect.lastElementChild);
        }

        const allData = await loadJSON();
        const products = allData.products; 

        let product = id.replace("optionSellProduct", "")
        let productData = products.find(p => p.id == product)
        let tags = productData.tags

        for (let i = 0; i < tags.length; i++) {
            loadElement(newOption, sellProductPriceSelect)
            const newSelectOption = sellProductPriceSelect.lastElementChild;
            newSelectOption.innerText = tags[i];
            newSelectOption.id = "optionSellPrice" + i + "Product" + product;
            optimizeOption(newSelectOption)
            if (newSelectOption === sellProductPriceSelect.firstElementChild) newSelectOption.classList.add("shownOption")
        }
    }
}