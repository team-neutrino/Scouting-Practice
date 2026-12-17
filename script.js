var cookies = 0;
var upgrade1 = 25;
var upgrade2 = 49;
var upgrade3 = 250;
var cpc = 1;
var cps = 0;
var seconds;
var quotes = ["Aberration", "Germany is a State", "Nike Air Force 1 Pro Maxes", "WHO'S IN THE HOUSE", "Ouch an ant bit me!", "Manifest an Orange", "Pearl Harbor Bombed the United States", "Don't forget to close the door"
]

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
        document.getElementById("Up1").textContent = "Barrelbow - Cost: " + upgrade1;
    }
    pickQuote()
}
function input2() {
    if (cookies >= upgrade2) {
        cookies -= upgrade2
        cps++
        upgrade2 = Math.floor(upgrade2 * 1.25)
        document.getElementById("changeNumber").textContent = "Number of Cookies: " + cookies;
        document.getElementById("Up2").textContent = "justplayinggames - Cost: " + upgrade2;
        clearInterval(seconds);
        seconds = setInterval(() => {
            cookies++;
            document.getElementById("changeNumber").textContent = "Number of Cookies: " + cookies;
        }, 1000 / cps)
    }
    pickQuote()
}
function input3() {
    if (cookies >= upgrade3) {
        cookies -= upgrade3
        cpc = cpc * 2
        upgrade3 = Math.floor(upgrade3 * 7)
        document.getElementById("changeNumber").textContent = "Number of Cookies: " + cookies;
        document.getElementById("Up3").textContent = "UltimateLeader - Cost: " + upgrade3;
    }
    pickQuote()
}
function pickQuote() {
    var randomNumber = Math.floor(Math.random(0, quotes.length))
    document.getElementById("pickQuote").textContent = quotes[randomNumber]
}