const root = document.documentElement;

//elemek
const productStatListItem = `<li id="newStatListItem"><span id="newStatListItemName"></span> <span><strong id="newStatListItemCount">0 db</strong><strong id="newStatListItemWorth">0 HUF</strong></span></li>`
const productProfitListItem = `<li id="newProfitListItem"><span id="newProfitListItemName">Profit: </span> <span><strong id="newProfitListItemCountPrice">0 HUF / db</strong><strong id="newProfitListItemWorth">0 HUF</strong></span></li>`
const productTag = `<div class="buyTag" id="newProductTag"></div>`
const newSelectItem = `<div class="option" id="newSelectItem"></div>`
const productListItem = `
<li id="newProductListItem">
    <span id="newProductName"></span>
    <span id="newProductCount"></span>
    <span>
        <svg class="edit" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path fill-rule="evenodd" d="M11.32 6.176H5c-1.105 0-2 .949-2 2.118v10.588C3 20.052 3.895 21 5 21h11c1.105 0 2-.948 2-2.118v-7.75l-3.914 4.144A2.46 2.46 0 0 1 12.81 16l-2.681.568c-1.75.37-3.292-1.263-2.942-3.115l.536-2.839c.097-.512.335-.983.684-1.352l2.914-3.086Z" clip-rule="evenodd"/>
            <path fill-rule="evenodd" d="M19.846 4.318a2.148 2.148 0 0 0-.437-.692 2.014 2.014 0 0 0-.654-.463 1.92 1.92 0 0 0-1.544 0 2.014 2.014 0 0 0-.654.463l-.546.578 2.852 3.02.546-.579a2.14 2.14 0 0 0 .437-.692 2.244 2.244 0 0 0 0-1.635ZM17.45 8.721 14.597 5.7 9.82 10.76a.54.54 0 0 0-.137.27l-.536 2.84c-.07.37.239.696.588.622l2.682-.567a.492.492 0 0 0 .255-.145l4.778-5.06Z" clip-rule="evenodd"/>
        </svg>
        <svg class="minus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path fill-rule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm5.757-1a1 1 0 1 0 0 2h8.486a1 1 0 1 0 0-2H7.757Z" clip-rule="evenodd"/>
        </svg>
        <svg class="delete" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path fill-rule="evenodd" d="M8.586 2.586A2 2 0 0 1 10 2h4a2 2 0 0 1 2 2v2h3a1 1 0 1 1 0 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a1 1 0 0 1 0-2h3V4a2 2 0 0 1 .586-1.414ZM10 6h4V4h-4v2Zm1 4a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Zm4 0a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Z" clip-rule="evenodd"/>
        </svg>
    </span>
</li>`
const newOption = `<div class="option" id="newOption"></div>`

//Cim
const title = document.getElementById("title");

//Nav gombok
const toMain = document.getElementById("toMain");
const toPage1 = document.getElementById("to1");
const toPage2 = document.getElementById("to2");
const toPage3 = document.getElementById("to3");
const toPage4 = document.getElementById("to4");
const toSettings = document.getElementById("toSettings");


//Oldalak
const MainPage = document.getElementById("main-page");
const Page1 = document.getElementById("page-1");
const Page2 = document.getElementById("page-2");
const Page3 = document.getElementById("page-3");
const Page4 = document.getElementById("page-4");
const SettingsPage = document.getElementById("settings-page");

//Bevételek
const statSells = document.getElementById("statSells");
const allSellsCount = document.getElementById("allSellsCount");
const allSellsWorth = document.getElementById("allSellsWorth");
const daySellsCount = document.getElementById("daySellsCount");
const daySellsWorth = document.getElementById("daySellsWorth");
const weekSellsCount = document.getElementById("weekSellsCount");
const weekSellsWorth = document.getElementById("weekSellsWorth");
const monthSellsCount = document.getElementById("monthSellsCount");
const monthSellsWorth = document.getElementById("monthSellsWorth");
const toSellProduct = document.getElementById("toSellProduct");

//Kiadások
const statBuys = document.getElementById("statBuys");
const allBuysCount = document.getElementById("allBuysCount");
const allBuysWorth = document.getElementById("allBuysWorth");
const dayBuysCount = document.getElementById("dayBuysCount");
const dayBuysWorth = document.getElementById("dayBuysWorth");
const weekBuysCount = document.getElementById("weekBuysCount");
const weekBuysWorth = document.getElementById("weekBuysWorth");
const monthBuysCount = document.getElementById("monthBuysCount");
const monthBuysWorth = document.getElementById("monthBuysWorth");
const toBuyProduct = document.getElementById("toBuyProduct");

//Áttekintés
const statProfits = document.getElementById("statProfits");
const allProfit = document.getElementById("allProfit");
const monthProfit = document.getElementById("monthProfit");
const weekProfit = document.getElementById("weekProfit");
const dayProfit = document.getElementById("dayProfit");
const allProfitContainer = document.getElementById("allProfitContainer")
const monthProfitContainer = document.getElementById("monthProfitContainer")
const weekProfitContainer = document.getElementById("weekProfitContainer")
const dayProfitContainer = document.getElementById("dayProfitContainer")

//Eladás
const sellProductNameSelect = document.getElementById("sellProductNameSelect");
const sellProductCount = document.getElementById("sellProductCount");
const sellProductPriceSelect = document.getElementById("sellProductPriceSelect");
const sellProductPrice = document.getElementById("sellProductPrice");
const sellProductCurr = document.getElementById("sellProductCurr");
const sellProductFullPrice = document.getElementById("sellProductFullPrice");
const sellProductFullCurr = document.getElementById("sellProductFullCurr");
const sellProductComment = document.getElementById("sellProductComment");
const sellProductBtn = document.getElementById("sellProductBtn");

//Meglévő Termék Vásárlása
const buyExistProductNameSelect = document.getElementById("buyExistProductNameSelect");
const buyExistProductPrice = document.getElementById("buyExistProductPrice");
const buyExistProductCurr = document.getElementById("buyExistProductCurr");
const buyExistProductFullPrice = document.getElementById("buyExistProductFullPrice");
const buyExistProductFullCurr = document.getElementById("buyExistProductFullCurr");
const buyExistProductCount = document.getElementById("buyExistProductCount");
const buyExistProductBtn = document.getElementById("buyExistProductBtn");

//Új Termék Vásárlása
const buyNewProductName = document.getElementById("buyNewProductName");
const buyNewProductPrice = document.getElementById("buyNewProductPrice");
const buyNewProductCurr = document.getElementById("buyNewProductCurr");
const buyNewProductFullPrice = document.getElementById("buyNewProductFullPrice");
const buyNewProductFullCurr = document.getElementById("buyNewProductFullCurr");
const buyNewProductCount = document.getElementById("buyNewProductCount");
const buyNewProductSellPrices = document.getElementById("buyNewProductSellPrices");
const buyNewProductTagPrice = document.getElementById("buyNewProductTagPrice");
const buyNewProductTagCurr = document.getElementById("buyNewProductTagCurr");
const buyNewProductAddTag = document.getElementById("buyNewProductAddTag");
const buyNewProductBtn = document.getElementById("buyNewProductBtn");

//Termékkezelő
const productSearch = document.getElementById("productSearch");
const productList = document.getElementById("productList");