const root = document.documentElement;

//elemek
const productStatListItem = `<li id="newStatListItem"><span id="newStatListItemName"></span> <span><strong id="newStatListItemCount">0 db</strong><strong id="newStatListItemWorth">0 HUF</strong></span></li>`
const productProfitListItem = `<li id="newProfitListItem"><span id="newProfitListItemName">Profit: </span> <span><strong id="newProfitListItemCountPrice">0 HUF / db</strong><strong id="newProfitListItemWorth">0 HUF</strong></span></li>`
const productTag = `<div class="buyTag" id="newProductTag"></div>`
const newSelectItem = `<div class="option" id="newSelectItem"></div>`

//Cim
const title = document.getElementById("title")

//Nav gombok
const toMain = document.getElementById("toMain")
const toPage1 = document.getElementById("to1")
const toPage2 = document.getElementById("to2")
const toPage3 = document.getElementById("to3")
const toSettings = document.getElementById("toSettings")


//Oldalak
const MainPage = document.getElementById("main-page")
const Page1 = document.getElementById("page-1")
const Page2 = document.getElementById("page-2")
const Page3 = document.getElementById("page-3")
const SettingsPage = document.getElementById("settings-page")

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