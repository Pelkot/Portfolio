"use strict";
let bigThings;
let credit;
let subText = "Just use typescript..."

window.onload = async function(){
    bigThings = document.getElementById("sub");
    credit = document.getElementById("credit");
    credit.style.transition = "opacity 2s ease-in";
    bigThings.style.transition = "opacity .5s ease-in";

    setTimeout(addText,5000);
    setTimeout(fadeIn,1000);
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function addText() {
    bigThings.style.opacity = "1";
    for (let i = 0; i < subText.length; i++) {
        await delay(120);
        bigThings.innerHTML += subText.substring(i,i+1);
    }
}

function fadeIn(){
    credit.style.opacity = "1";
}