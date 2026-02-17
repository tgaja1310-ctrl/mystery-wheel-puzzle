
const wheel1Numbers = [1,7,3,4,0,5,2,6,3,8,2,4];
const wheel2Numbers =[1,9,2,5,6,1,3,4,8,2,5,0];
const wheel3Numbers = [7,5,2,8,3,1,9,0,6,2,3,7];

let positions = [0,0,0];
let selectedValues = [
    wheel1Numbers[0],
    wheel2Numbers[0],
    wheel3Numbers[0]
];

let startTime = Date.now();
let solved = false;



setInterval(()=>{
    if(solved) return;

    let seconds = Math.floor((Date.now()-startTime)/1000);
    document.getElementById("timer").innerText =
    "Time Spent: " + seconds + " sec";

},1000);



createWheel("wheel1", wheel1Numbers, 155);
createWheel("wheel2", wheel2Numbers, 105);
createWheel("wheel3", wheel3Numbers, 62);

updateLiveNumbers();


function createWheel(id, numbers, radius){

    const wheel = document.getElementById(id);
    wheel.innerHTML = "";

    const sectionAngle = 360 / numbers.length;

    /* Screenshot-like soft pastel colors */
    const colors = [
        "#f6c667","#f46d6d","#6fa8dc","#5bd3b4",
        "#f3df9b","#9e95e2","#ec6f9e","#76c7c5",
        "#f4a48b","#e17055","#20b2aa","#6c5ce7"
    ];

    let gradient = "";

    for(let i=0;i<numbers.length;i++){
        let start=i*sectionAngle;
        let end=start+sectionAngle;
        gradient += `${colors[i]} ${start}deg ${end}deg,`;
    }

   
    wheel.style.background = `conic-gradient(${gradient.slice(0,-1)})`;
    wheel.style.border = "none";


    numbers.forEach((num,i)=>{

        const angle=i*sectionAngle + sectionAngle/2;

        const span=document.createElement("span");
        span.innerText=num;

        span.style.position="absolute";
        span.style.left="50%";
        span.style.top="50%";
        span.style.transformOrigin="0 0";

 
        span.style.transform =
        `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`;

        /* BLACK normal text */
        span.style.color="black";
        span.style.fontWeight="normal";
        span.style.fontSize="18px";

        wheel.appendChild(span);
    });
}



function spinStep(num,direction){

    if(solved) return;

    const wheel=document.getElementById("wheel"+num);
    const numbers=[wheel1Numbers,wheel2Numbers,wheel3Numbers][num-1];

    if(direction==="right"){
        positions[num-1]=(positions[num-1]+1)%12;
    } else {
        positions[num-1]=(positions[num-1]-1+12)%12;
    }

    let rotateAngle = positions[num-1]*30;
    wheel.style.transform=`rotate(${-rotateAngle}deg)`;

    selectedValues[num-1]=numbers[positions[num-1]];

    updateLiveNumbers();

    let sum = selectedValues[0]+selectedValues[1]+selectedValues[2];

    if(sum===12){
        solved = true;

        document.getElementById("liveNumbers").innerHTML =
        "Current Selection: " +
        selectedValues[0] + " | " +
        selectedValues[1] + " | " +
        selectedValues[2] +
        " = <b>12</b><br><br>" +
        "✅ Perfect! All Directions = 12<br>";
        let timeSpent = Math.floor((Date.now()-startTime)/1000);
        localStorage.setItem("timeSpent", timeSpent);

        setTimeout(()=>{
            window.location.href="./feedback.html";
        },2000);
    }
}


function updateLiveNumbers(){

    let sum = selectedValues[0]+selectedValues[1]+selectedValues[2];

    document.getElementById("liveNumbers").innerText =
    "Current Selection: " +
    selectedValues[0] + " | " +
    selectedValues[1] + " | " +
    selectedValues[2] +
    " = " + sum;
}

function toggleHint(n){
    document.getElementById("hint"+n).classList.toggle("hidden");
}
