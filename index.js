var navigationMenu
var navigationMenuBg

function openNavigationMenu(){
    console.log("Navigasyon menüsü yükleniyor...")
    navigationMenuBg.style.zIndex = "99"
    navigationMenuBg.style.backdropFilter = "blur(5px)"
    navigationMenu.style.opacity = "1"
}

function closeNavigationMenu(){
    navigationMenuBg.style.zIndex = "-1"
    navigationMenuBg.style.backdropFilter = ""
    navigationMenu.style.opacity = "0"
}


window.onload = function(){
    navigationMenu = document.getElementById("navigationMenu")
    navigationMenuBg = document.getElementById("navigationMenuBg")
}