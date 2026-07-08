const menuList = document.getElementById("menu-list");
const menuButton = document.getElementById("menu-btn");

menuButton.addEventListener("click", () => {
    if (menuList.classList.contains("hidden")) {
        menuList.classList.remove("hidden");

        setTimeout(() =>{
            menuList.classList.remove("opacity-0")
        }, 10);
    }else{
        menuList.classList.add("opacity-0");

        setTimeout(() => {
            menuList.classList.add("hidden");
        }, 300);
    }

    menuButton.textContent = menuButton.textContent === "☰" ? "✖" :  "☰";
})