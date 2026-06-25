const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

let memory = 0;

// ---------------- BASIC ----------------

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function backspace(){
    display.value = display.value.slice(0,-1);
}

// ---------------- HISTORY ----------------

function addHistory(exp,result){

    const li = document.createElement("li");

    li.textContent = `${exp} = ${result}`;

    historyList.prepend(li);
}

function clearHistory(){
    historyList.innerHTML = "";
}

// ---------------- CALCULATE ----------------

function calculate(){

    try{

        let exp = display.value;

        exp = exp.replace(/÷/g,"/");
        exp = exp.replace(/×/g,"*");

        let result = eval(exp);

        addHistory(display.value,result);

        display.value = result;

    }
    catch{

        display.value = "Error";

    }
    let count =
Number(localStorage.getItem("count") || 0);

count++;

localStorage.setItem("count",count);

document.getElementById("calcCount").innerText = count;

}

// ---------------- SCIENTIFIC ----------------

function sqrt(){

    let value = Number(display.value);

    let result = Math.sqrt(value);

    addHistory(`√(${value})`,result);

    display.value = result;
}

function square(){

    let value = Number(display.value);

    let result = value ** 2;

    addHistory(`${value}²`,result);

    display.value = result;
}

function cube(){

    let value = Number(display.value);

    let result = value ** 3;

    addHistory(`${value}³`,result);

    display.value = result;
}

function insertPi(){

    display.value += Math.PI.toFixed(8);

}

function factorial(){

    let n = Number(display.value);

    if(n < 0){
        display.value = "Error";
        return;
    }

    let result = 1;

    for(let i=1;i<=n;i++){

        result *= i;

    }

    addHistory(`${n}!`,result);

    display.value = result;
}

// ---------------- TRIGONOMETRY ----------------

function sinFunc(){

    let value = Number(display.value);

    let result =
    Math.sin(value * Math.PI / 180);

    addHistory(`sin(${value})`,result);

    display.value = result;
}

function cosFunc(){

    let value = Number(display.value);

    let result =
    Math.cos(value * Math.PI / 180);

    addHistory(`cos(${value})`,result);

    display.value = result;
}

function tanFunc(){

    let value = Number(display.value);

    let result =
    Math.tan(value * Math.PI / 180);

    addHistory(`tan(${value})`,result);

    display.value = result;
}

// ---------------- LOG ----------------

function logFunc(){

    let value = Number(display.value);

    let result = Math.log10(value);

    addHistory(`log(${value})`,result);

    display.value = result;
}

function lnFunc(){

    let value = Number(display.value);

    let result = Math.log(value);

    addHistory(`ln(${value})`,result);

    display.value = result;
}

// ---------------- MEMORY ----------------

function memoryAdd(){

    memory += Number(display.value || 0);

}

function memorySub(){

    memory -= Number(display.value || 0);

}

function memoryRecall(){

    display.value = memory;

}

function memoryClear(){

    memory = 0;

}

// ---------------- THEME ----------------

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

});

// ---------------- KEYBOARD ----------------

document.addEventListener("keydown",(e)=>{

    const allowed =
    "0123456789+-*/.%()";

    if(allowed.includes(e.key)){

        appendValue(e.key);

    }

    if(e.key==="Enter"){

        calculate();

    }

    if(e.key==="Backspace"){

        backspace();

    }

    if(e.key==="Escape"){

        clearDisplay();

    }

});
function calculateBMI(){

const weight =
Number(document.getElementById("weight").value);

const height =
Number(document.getElementById("height").value)/100;

const bmi =
(weight/(height*height)).toFixed(2);

document.getElementById("bmiResult")
.innerText = "BMI: " + bmi;

}

function calculateAge(){

const dob =
new Date(document.getElementById("dob").value);

const today = new Date();

let age =
today.getFullYear() - dob.getFullYear();

document.getElementById("ageResult")
.innerText = "Age: " + age + " years";

}
function percentage(){
    let value = Number(display.value);
    display.value = value / 100;
}
function exportHistory(){

    let data = "";

    document.querySelectorAll("#historyList li")
    .forEach(item=>{
        data += item.innerText + "\n";
    });

    const blob = new Blob([data], {type:"text/plain"});

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "history.txt";

    link.click();
}
localStorage.setItem(
"calcHistory",
historyList.innerHTML
);
window.onload = function(){

    historyList.innerHTML =
    localStorage.getItem("calcHistory") || "";

}
setInterval(()=>{

document.getElementById("clock").innerText =
new Date().toLocaleTimeString();

},1000);
function hideAll(){

document.getElementById("calculatorSection").style.display="none";
document.getElementById("bmiSection").style.display="none";
document.getElementById("ageSection").style.display="none";
document.getElementById("converterSection").style.display="none";
document.getElementById("financeSection").style.display="none";
document.getElementById("graphSection").style.display="none";

}
function showCalculator(){

hideAll();

document.getElementById("calculatorSection")
.style.display="block";

}

function showBMI(){

hideAll();

document.getElementById("bmiSection")
.style.display="block";

}

function showAge(){

hideAll();

document.getElementById("ageSection")
.style.display="block";

}

function showConverter(){

hideAll();

document.getElementById("converterSection")
.style.display="block";

}

function showFinance(){

hideAll();

document.getElementById("financeSection")
.style.display="block";

}
function convertUnits(){

const value =
parseFloat(
document.getElementById("unitValue").value
);

const from =
document.getElementById("fromUnit").value;

const to =
document.getElementById("toUnit").value;

if(isNaN(value)){
alert("Enter a value");
return;
}

const conversionRates = {
meter:1,
kilometer:0.001,
centimeter:100,
millimeter:1000,
inch:39.3701,
foot:3.28084,
yard:1.09361,
mile:0.000621371
};

const meters =
value / conversionRates[from];

const result =
meters * conversionRates[to];

document.getElementById("converterResult")
.innerText =
`${value} ${from} = ${result.toFixed(4)} ${to}`;

}
function calculateSI(){

let p =
Number(document.getElementById("principal").value);

let r =
Number(document.getElementById("rate").value);

let t =
Number(document.getElementById("time").value);

let si =
(p*r*t)/100;

document.getElementById("siResult")
.innerText =
"Simple Interest = " + si;

}
function showGraph(){

hideAll();

document.getElementById("graphSection")
.style.display="block";

}
function drawGraph(){

const canvas =
document.getElementById("graphCanvas");

const ctx =
canvas.getContext("2d");

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

ctx.beginPath();

ctx.strokeStyle = "#00e5ff";

const expr =
document.getElementById("graphInput").value;

for(let px=0; px<canvas.width; px++){

let x =
(px-canvas.width/2)/20;

let y;

try{

y = eval(expr);

}catch{

alert("Invalid Expression");

return;

}

let py =
canvas.height/2 - y*20;

if(px===0){

ctx.moveTo(px,py);

}else{

ctx.lineTo(px,py);

}

}

ctx.stroke();

ctx.beginPath();

ctx.strokeStyle="#888";

ctx.moveTo(0,canvas.height/2);
ctx.lineTo(canvas.width,canvas.height/2);

ctx.moveTo(canvas.width/2,0);
ctx.lineTo(canvas.width/2,canvas.height);

ctx.stroke();

}
window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader")
.style.display="none";

},2000);

});

