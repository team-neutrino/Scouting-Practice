var cookies = 0;
var cookiesPerClick = 1;
var upgrade1 = 25;

function updateCookies() {
    cookies += cookiesPerClick;
    document.getElementById("changeNumber").textContent = "Cookies: " + cookies;
}

function input1() {
    if (cookies >= upgrade1) {
        cookies -= upgrade1;
        document.getElementById("changeNumber").textContent = "Cookies: " + cookies;
        cookiesPerClick++;
        upgrade1 = Math.floor(upgrade1 * 1.25);
        document.getElementById("up1").textContent = "Cost: " + upgrade1;
    }
}