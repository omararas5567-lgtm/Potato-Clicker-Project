const potatoesCount = document.getElementById("potatoesCount");
const plantBtn = document.getElementById("plantBtn");
const upgBtn = document.getElementById("upgBtn");
const message = document.getElementById("message");
const upgCost = document.getElementById("upgCost");
const hireBtn = document.getElementById("hireBtn");
const hireCostInf = document.getElementById("hireCostInf");
const levelShow = document.getElementById("levelShow");
const passiveShow = document.getElementById("passiveShow");
const myImg = document.getElementById("myImg");
let numOfPotatoes = 0;
let gain = 1;
let multiply = 1.7;
let multiplier = 3;
let upgradeCost = 15;
let hireCost = 40;
let passiveIncome = 0;
let farmers = 0;
let level = 0;
let totalScore = 0;
let levelUpCost = 10;
upgCost.textContent = upgradeCost + "🥔";
hireCostInf.textContent = hireCost  + "🥔";
levelShow.textContent = "current level: " + level;

plantBtn.onclick = function(){
    numOfPotatoes += gain;
    potatoesCount.textContent = Math.ceil(numOfPotatoes);
    hireCostInf.textContent = hireCost  + "🥔";
    totalScore += gain;
    if(totalScore >= levelUpCost){
        levelup();
    }
}

upgBtn.onclick = function(){
    if(numOfPotatoes >= upgradeCost){
        numOfPotatoes -= upgradeCost;
        potatoesCount.textContent = Math.ceil(numOfPotatoes);

        gain = gain * multiply;
        upgradeCost = Math.ceil(upgradeCost * multiplier);
        upgCost.textContent = upgradeCost + "🥔";
        hireCostInf.textContent = hireCost  + "🥔";
        message.style.color = "green";
        message.textContent = "successfully upgraded";
    }
    else{
        message.style.color = "red";
        message.textContent = "no enough potatoes";
    }
}

hireBtn.onclick = function(){
    if(numOfPotatoes >= hireCost){
        numOfPotatoes -= hireCost;
        potatoesCount.textContent = Math.ceil(numOfPotatoes);
        if(farmers === 0){
            farmers += 1;
            passiveIncome += 1;
            hireBtn.textContent = "Upgrade Farmers";
            message.style.color = "green";
            hireCost = Math.ceil(hireCost * 3);
            hireCostInf.textContent = hireCost  + "🥔";
            message.textContent = "You hired your first farmer 👨‍🌾" + " your income is: " + passiveIncome + "🥔 p/s";
        }
        else {
            farmers += 1
            passiveIncome *= 3;
            hireCost = Math.ceil(hireCost * 3);
            hireCostInf.textContent = hireCost  + "🥔";
            message.style.color = "green";
            message.textContent = "Farmers upgraded! Total: " + farmers + " your income is: " + passiveIncome + "🥔 p/s";
        }
    }
    else{
        message.style.color = "red";
        message.textContent = "no enough potatoes";
    }
}

function passiveIncomings(){
    numOfPotatoes += passiveIncome;
    potatoesCount.textContent = Math.ceil(numOfPotatoes);
}

function displayLevel(){
    levelShow.textContent = "current level: " + level;

}
function displayPassive(){
    passiveShow.textContent = "per second " + passiveIncome;

}
setInterval(displayLevel, 500);
setInterval(displayPassive, 500);

setInterval(passiveIncomings, 1000);

 function levelup(){
     if (totalScore >= levelUpCost) { 
        level += 1;

        
        if (level < 5) {
            levelUpCost = Math.floor(levelUpCost * 2.0);
        } else if (level >= 5 && level < 10) {
            levelUpCost = Math.floor(levelUpCost * 2.5);
            myImage.src = "img2.png"; // image at level 5
        } else if (level >= 10 && level < 20) {
            levelUpCost = Math.floor(levelUpCost * 2.5);
            myImage.src = "img3.png"; // image at level 10
        } else if (level >= 20) {
            levelUpCost = Math.floor(levelUpCost * 2.5);
            myImage.src = "img3.png"; // image at level 20
        }
        
    else {

    }
}
}
