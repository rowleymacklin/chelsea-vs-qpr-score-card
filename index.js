let resultsOne = 0;
let resultsTwo = 0;
let resetAllScores = 0;

let buttonOneAddOne = document.getElementById("homeButtonAddOne");
let homeStoreEl = document.getElementById("home-el");
let buttonTwoAddOne = document.getElementById("awayButtonAddOne");
let awayStoreEl = document.getElementById("away-el");
let buttonResetAll = document.getElementById("reset-scores");

function increaseHomeScoreOne(){
    resultsOne += 1;
    homeStoreEl.textContent = resultsOne;
}

function increaseHomeScoreTwo(){
    resultsOne += 2;
    homeStoreEl.textContent = resultsOne;
}

function increaseHomeScoreThree(){
    resultsOne += 3;
    homeStoreEl.textContent = resultsOne;
}

function increaseAwayScoreOne(){
    resultsOne += 1;
    awayStoreEl.textContent = resultsOne;
}

function increaseAwayScoreTwo(){
    resultsOne += 2;
    awayStoreEl.textContent = resultsOne;
}

function increaseAwayScoreThree(){
    resultsOne += 3;
    awayStoreEl.textContent = resultsOne;
}

function resetAllTheScores(){
    resetAllScores = 0;
    homeStoreEl.textContent = resetAllScores;
    awayStoreEl.textContent = resetAllScores;
}
