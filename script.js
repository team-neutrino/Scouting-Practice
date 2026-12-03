var cookies = 0;
var upgrade1 = 25;
var cpc = 1;

function updateCookies() {
    cookies+=cpc;
    document.getElementById("changeNumber").textContent = "Number of Cookies: " + cookies;
}
function input1() {
if(cookies >= upgrade1) {
    cookies -= upgrade1
    cpc++
    upgrade1 = Math.floor(upgrade1 * 1.25)
    document.getElementById("changeNumber").textContent = "Number of Cookies: " + cookies;
    document.getElementById("Up1").textContent = "Cost: " + upgrade1;
}

}