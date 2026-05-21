

function toast(msg){
let t=document.getElementById("toast");
t.innerText=msg;
t.classList.add("show");
setTimeout(()=>t.classList.remove("show"),2000);
}

function icon(code){
let i=document.getElementById("icon");

if(code==0) i.innerHTML='<i class="fa-solid fa-sun"></i>';
else if(code<=2) i.innerHTML='<i class="fa-solid fa-cloud-sun"></i>';
else if(code<=65) i.innerHTML='<i class="fa-solid fa-cloud-rain"></i>';
else i.innerHTML='<i class="fa-solid fa-snowflake"></i>';
}

async function searchCity(){

let city=document.getElementById("city").value;
if(!city){toast("Enter city");return;}

let geo=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
let g=await geo.json();

if(!g.results){toast("Not found");return;}

let c=g.results[0];
fetchWeather(c.latitude,c.longitude,c.name+", "+c.country);
}

async function fetchWeather(lat,lon,name){

let url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,pressure_msl,apparent_temperature,visibility,weather_code`;

let res=await fetch(url);
let d=await res.json();
let c=d.current;

document.getElementById("name").innerText=name;
document.getElementById("temp").innerText=Math.round(c.temperature_2m)+"°C";
document.getElementById("desc").innerText="Weather Code: "+c.weather_code;

document.getElementById("hum").innerText=c.relative_humidity_2m+"%";
document.getElementById("wind").innerText=c.wind_speed_10m+" km/h";
document.getElementById("press").innerText=c.pressure_msl+" hPa";
document.getElementById("feel").innerText=Math.round(c.apparent_temperature)+"°C";
document.getElementById("vis").innerText=(c.visibility/1000).toFixed(1)+" km";
document.getElementById("loc").innerText=lat.toFixed(1)+","+lon.toFixed(1);

icon(c.weather_code);
}

function geo(){
navigator.geolocation.getCurrentPosition(p=>{
fetchWeather(p.coords.latitude,p.coords.longitude,"Your Location");
});
}

document.getElementById("city").addEventListener("keypress",(e)=>{
if(e.key==="Enter") searchCity();
});

