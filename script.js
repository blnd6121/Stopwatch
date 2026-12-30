const display = document.getElementById("display");
const startButton = document.getElementById("startBtn");
const stopButton = document.getElementById("stopBtn");
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

function start(){

    if(!isRunning){
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update , 20);
        isRunning = true;
        startButton.hidden = true;
        stopButton.hidden = false;
        
    }

}

function stop(){
    if(isRunning){
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
        stopButton.hidden = true;
        startButton.hidden = false;
    }
    
}
function reset(){

    clearInterval(timer);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    display.textContent = "00:00:00:00";
    stopButton.hidden = true;
    startButton.hidden = false;
}
function update(){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
    let seconds = Math.floor(elapsedTime / 1000 %60 );
    let miliseconds = Math.floor(elapsedTime % 1000 /10 );

    hours = hours.toString().padStart(2,0);
    minutes = minutes.toString().padStart(2,0);
    seconds = seconds.toString().padStart(2,0);
    miliseconds = miliseconds.toString().padStart(2,0);

    display.textContent = `${hours}:${minutes}:${seconds}:${miliseconds}`
}