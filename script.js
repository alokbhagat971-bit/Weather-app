const input=document.getElementById("weatherId");
const btn=document.getElementById("weather-button");
const url="https://api.openweathermap.org/data/2.5/weather?q=";
const apikey="1da20a9c52f612401287be611944ee3c";
const icon=document.getElementById("sun-icon");
function checkImg(newSrc){
    icon.classList.add("fade-out");
    setTimeout(()=>{
        icon.src=newSrc;
        icon.classList.remove("fade-out");
    },1000);
}
async function checkWeather(city){
    const response = await fetch(url+city+`&units=metric&appid=${apikey}`);
    var data=await response.json();
    console.log(data);
    document.querySelector("#city").innerHTML=data.name;
    document.querySelector("#temperature").innerHTML=data.main.temp;
    document.querySelector("#wind-value").innerHTML=data.wind.speed;
    document.querySelector("#humid-value").innerHTML=data.main.humidity;
    const weatherMap = {
    Clear: "images/sun.png",
    Clouds: "images/clouds.png",
    Rain: "images/rainy-day.png",
    Mist: "images/mist.png",
    Thunderstorm: "images/thunderstorm.png",
    Snow: "images/snowfall.png"
};

    const condition=data.weather[0].main;
    const newImg=weatherMap[condition] || "images/default.png";
    checkImg(newImg);
}
btn.addEventListener('click',() => {
    if(input.value==='')
        alert("Invalid Input");
    else
    checkWeather(input.value);
});
document.body.addEventListener('keydown',(e)=>{
    if(e.key==='Enter'){
        if(input.value==='')
        alert("Invalid Input");
        else
        checkWeather(input.value);
    }
});
window.addEventListener("load",() =>{
    const audio=document.getElementById("test-audio");
    audio.play();
});
function playMusic(){
    const audio=document.getElementById("test-audio");
    audio.muted=false;
    audio.play();
}
btn.addEventListener('click',() =>{
            playMusic();

},{once:true});
document.body.addEventListener('keydown',(e) =>{
    if(e.key==='Enter')
    {
            playMusic();
}
},{once:true});