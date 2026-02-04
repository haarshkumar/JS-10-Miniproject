let userSeq = [];
let gameSeq = []

let btns = ["red", "green", "blue", "yellow"];
let level = 0;
let h3 = document.querySelector("h3");
let started = false;

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("Game started..");
        started = true;
        levelup();
    }
})

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(()=>{
        btn.classList.remove("flash")
    },150);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(()=>{
        btn.classList.remove("userflash")
    },150);
}
function levelup(){
    level++;
    h3.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*3);
    let randCol = btns[randIdx];
    let randBtn = document.querySelector(`.${randCol}`);
    gameSeq.push(randCol);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(){
    let 
}
function btnPress(){
    console.log(this);
    let btn = this;
    userFlash(btn);

    let userCol = btn.getAttribute("id");
    console.log(userCol);
    userSeq.push(userCol);
    console.log(userSeq);
}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
     btn.addEventListener("click", btnPress);
}