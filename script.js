var cookies = 0;
var upgrade1 = 25;
var upgrade2 = 49;
var cpc = 1;
var cps = 0;
var seconds;

function updateCookies() {
    cookies += cpc;
    document.getElementById("changeNumber").textContent = "Number of Cookies: " + cookies;
}
function input1() {
    if (cookies >= upgrade1) {
        cookies -= upgrade1
        cpc++
        upgrade1 = Math.floor(upgrade1 * 1.25)
        document.getElementById("changeNumber").textContent = "Number of Cookies: " + cookies;
        document.getElementById("Up1").textContent = "Cost: " + upgrade1;
    }

}
function input2() {
    if (cookies >= upgrade2) {
        cookies -= upgrade2
        cps++
        upgrade2 = Math.floor(upgrade2 * 1.25)
        document.getElementById("changeNumber").textContent = "Number of Cookies: " + cookies;
        document.getElementById("Up2").textContent = "Cost: " + upgrade2;
        clearInterval(seconds);
        seconds = setInterval(() => {
            cookies++;
            document.getElementById("changeNumber").textContent = "Number of Cookies: " + cookies;
        }, 1000 / cps)
    }
}
