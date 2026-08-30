const time = dayjs().format("HH");

function clock() { 
    const clockHTML = document.getElementById("weather__clock");
    const clock = dayjs().format("HH:mm:ss");
    clockHTML.textContent = clock;
}
//мистер Стей, сер ээ... мы изучили вопрос но тут есть одна загвоздка косательно....
async function getWheather(time) {
    const response = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=31.769&longitude=35.2163&hourly=temperature_2m,wind_speed_10m,relative_humidity_2m,apparent_temperature&timezone=Asia/Jerusalem&forecast_days=16"
        //"https://api.open-meteo.com/v1/forecast?latitude=31.35&longitude=35.2&hourly=temperature_2m&timezone=Asia/Jerusalem&forecast_days=1"        
    );

    const data = await response.json();
    const temp = data.hourly.temperature_2m[Number(time)];
    const tempHTML = document.getElementById("temp");
    tempHTML.textContent = `${temp}°`;

    const humidity = data.hourly.relative_humidity_2m[Number(time)];
    const humidityHTML = document.getElementById("humidity");
    humidityHTML.textContent = `${humidity}%`


    const windSpeed = data.hourly.wind_speed_10m[Number(time)];
    const windSpeedHTML = document.getElementById("windSpeed");
    windSpeedHTML.textContent = `${windSpeed} קמ״ש`;

    const apparent = data.hourly.apparent_temperature[Number(time)];
    const apparentHTML = document.getElementById("apparent");
    apparentHTML.textContent = `${apparent}°`;
}

getWheather(time);

setInterval(() => {
    clock()
}, 1000);


setInterval(() => {
    getWheather(time)
}, 1800000);