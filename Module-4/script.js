async function getWeather(){

const city=document.getElementById("city").value;

const url=`https://wttr.in/${city}?format=j1`;

try{

const response=await fetch(url);

const data=await response.json();

const weather=data.current_condition[0];

document.getElementById("result").innerHTML=`
<h3>${city}</h3>

<p>Temperature : ${weather.temp_C} °C</p>

<p>Humidity : ${weather.humidity}%</p>

<p>Weather : ${weather.weatherDesc[0].value}</p>
`;

}catch{

document.getElementById("result").innerHTML="Unable to fetch weather.";

}

}