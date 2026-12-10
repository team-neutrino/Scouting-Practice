var cookies = 100;
var cookiesPerClick = 1;
var cookiesPerSec = 0;
var upgrade1 = 25;
var upgrade2 = 49;
var seconds;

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

function input2() {
    if (cookies >= upgrade2) {
        cookies -= upgrade2;
        cookiesPerSec++;
        document.getElementById("changeNumber").textContent = "Cookies: " + cookies;
        upgrade2 = Math.floor(upgrade2 * 1.25);
        document.getElementById("up2").textContent = "Cost: " + upgrade2;
        clearInterval(seconds);
        seconds = setInterval(() => {
            cookies++;
            document.getElementById("changeNumber").textContent = "Cookies: " + cookies;
        }, 1000 / cookiesPerSec);
    }
}