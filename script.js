var buttonValue = 40;
var insufficientMoney = "Not enough money";
var clicksPerClick = 1;
var basicCPCUpgradeMultiplier = 1.3;
var basicCPSUpgradeMultiplier = 1.08;
var basicUpgradeCost = 50;
var betterUpgradeCost = 1000;
var costDisplay = "Cost: "
var clicksPerSecond = 0;
var clicksPerSecondCost = 45;
var betterClicksPerSecondCost = 950;
const greaterClicksPerSecond = setInterval(() => {
    let button = document.getElementById("mainButton");
    if (clicksPerSecond > 0) {
        buttonValue += 0.1 * clicksPerSecond;
        button.textContent = Math.round(buttonValue * 10) / 10;
    }
}, 100);

function changeValue() {
    let button = document.getElementById("mainButton");
    button.textContent = new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 2
    }).format(buttonValue);
}

function increment() {
    let button = document.getElementById("mainButton");
    buttonValue = buttonValue + 1 + (clicksPerClick - 1);
    changeValue();
}

function basicUpgrade() {
    let button = document.getElementById("basicUpgradeButton");
    let text = document.getElementById("basicUpgradeCost");
    if (buttonValue < basicUpgradeCost) {
        button.textContent = insufficientMoney;
        button.disabled = true;
        setTimeout(() => {
            button.textContent = "Basic Upgrade";
            button.disabled = false;
        }
            , 1000);
    }
    else {
        buttonValue = buttonValue - basicUpgradeCost;
        mainButton.textContent = buttonValue;
        clicksPerClick = clicksPerClick + 1;
        basicUpgradeCost = Math.floor(basicUpgradeCost * basicCPCUpgradeMultiplier);
        text.textContent = costDisplay + Math.floor(basicUpgradeCost);
    }
}

function betterUpgrade() {
    let button = document.getElementById("betterUpgradeButton");
    let text = document.getElementById("betterUpgradeCost")
    if (buttonValue < betterUpgradeCost) {
        button.textContent = insufficientMoney;
        button.disabled = true;
        setTimeout(() => {
            button.textContent = "Better Upgrade";
            button.disabled = false;
        }
            , 1000);
    }
    else {
        buttonValue = buttonValue - betterUpgradeCost;
        mainButton.textContent = buttonValue;
        clicksPerClick = clicksPerClick + 5;
        betterUpgradeCost = Math.floor(betterUpgradeCost * basicCPCUpgradeMultiplier);
        text.textContent = costDisplay + Math.floor(betterUpgradeCost);
    }
}

function clicksPerSecondUpgrade() {
    let button = document.getElementById("clicksPerSecondButton");
    let text = document.getElementById("clicksPerSecondCost");
    if (buttonValue < clicksPerSecondCost) {
        button.textContent = insufficientMoney;
        button.disabled = true;
        setTimeout(() => {
            button.textContent = "Clicks Per Second Upgrade";
            button.disabled = false;
        }
            , 1000);
    }
    else {
        buttonValue = buttonValue - clicksPerSecondCost;
        mainButton.textContent = buttonValue;
        clicksPerSecond = clicksPerSecond + 1;
        clicksPerSecondCost = Math.floor(clicksPerSecondCost * basicCPSUpgradeMultiplier);
        text.textContent = costDisplay + Math.floor(clicksPerSecondCost);
    }


}

function betterClicksPerSecondUpgrade() {
    let button = document.getElementById("betterClicksPerSecondButton");
    let text = document.getElementById("betterClicksPerSecondCost");
    if (buttonValue < betterClicksPerSecondCost) {
        button.textContent = insufficientMoney;
        button.disabled = true;
        setTimeout(() => {
            button.textContent = "CPS+";
            button.disabled = false;
        }
            , 1000);
    }
    else {
        buttonValue = buttonValue - betterClicksPerSecondCost;
        mainButton.textContent = buttonValue;
        clicksPerSecond = clicksPerSecond + 10;
        betterClicksPerSecondCost = Math.floor(betterClicksPerSecondCost * basicCPSUpgradeMultiplier);
        text.textContent = costDisplay + Math.floor(betterClicksPerSecondCost);
    }
}