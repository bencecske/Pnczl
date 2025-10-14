async function productListBtn(btn) {
    let btnClass = btn.classList[0]
    let parent = btn.parentElement.parentElement.id
    let id = parent.split("listItem")[1]

    switch (btnClass) {
        case "edit":
            editListItem(id, parent)
            break;
        
        case "delete":
            deleteListItem(id, parent)
            break

        default:
            minusListItem(id, parent)
            break;
    }
}

function editListItem(id, parent) {

}

async function deleteListItem(id, parent) {
    const response = await customMsgBox("Figyelem!", "Biztos törölni szeretnéd ezt a terméket?")
    
    if (response == true) {
        console.log("Törlés")
    } else {
        console.log("Mégse")
    }
}

function minusListItem(id, parent) {

}