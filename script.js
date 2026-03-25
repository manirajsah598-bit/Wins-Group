let stream;

async function startCamera(){
    stream = await navigator.mediaDevices.getUserMedia({video:true});
    document.getElementById("video").srcObject = stream;
}

function capture(){
    let random = Math.random();
    if(random > 0.5){
        document.getElementById("result").innerText = "Healthy Crop ✅";
    } else {
        document.getElementById("result").innerText = "Disease Detected ⚠️";
    }
}

function getWeather(){
    document.getElementById("temp").innerText = (25 + Math.random()*10).toFixed(1);
}

function calculate(){
    let yieldVal = document.getElementById("yield").value;
    let cost = document.getElementById("cost").value;
    let price = 2000;

    let revenue = yieldVal * price;
    let profit = revenue - cost;

    document.getElementById("profit").innerText = "Profit: ₹" + profit;
}

function soilCheck(){
    let val = Math.floor(Math.random()*100);
    document.getElementById("soil").innerText = val + "%";
}

function irrigation(){
    let min = document.getElementById("water").value;
    document.getElementById("waterResult").innerText =
        "Watering for " + min + " minutes 💧";
}