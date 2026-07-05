let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let timer = null;

function updateDisplay(){

let m = minutes < 10 ? "0"+minutes : minutes;
let s = seconds < 10 ? "0"+seconds : seconds;
let ms = milliseconds < 10 ? "0"+milliseconds : milliseconds;

document.getElementById("display").innerHTML =
`${m}:${s}:${ms}`;

}

function startTimer(){

if(timer !== null) return;

timer = setInterval(()=>{

milliseconds++;

if(milliseconds===100){
milliseconds=0;
seconds++;
}

if(seconds===60){
seconds=0;
minutes++;
}

updateDisplay();

},10);

}

function pauseTimer(){

clearInterval(timer);
timer=null;

}

function resetTimer(){

clearInterval(timer);
timer=null;

milliseconds=0;
seconds=0;
minutes=0;

updateDisplay();

}