const APIKEY = "c40aa26d07cf0144f50dd6b9bbec98a8"

let api = `https://api.openweathermap.org/data/2.5/weather?q=Krakow&appid=${APIKEY}&units=metric&lang=uk`

const mainTemp = document.querySelector("#main-temp")
const mainHumidity = document.querySelector("#humidity")
const windSpeed = document.querySelector("#wind-speed")
const sunrise = document.querySelector("#sunrise")
const sunset = document.querySelector("#sunset")
const nearbyTemp = document.querySelector("#nearby-temp")
const nearbyCity = document.querySelector("#nearby-city")
const nearbyDescription = document.querySelector("#nearby-description")
const nearbyTemp2 = document.querySelector("#nearby-temp2")
const nearbyCity2 = document.querySelector("#nearby-city2")
const nearbyDescription2 = document.querySelector("#nearby-description2")

async function sendRequest() {
    const response = await fetch(api)
    const data = await response.json()

    console.log(data);

    mainTemp.innerHTML = `${Math.round(data.main.temp)} °C`
    mainHumidity.innerHTML = `${data.main.humidity} %`
    windSpeed.innerHTML = `${data.wind.speed} km/h`

    let sunriseUnix = data.sys.sunrise
    let sunriseTime = new Date(sunriseUnix * 1000)

    sunrise.innerHTML = sunriseTime.toLocaleTimeString()

    let sunsetUnix = data.sys.sunset
    let sunsetTime = new Date(sunsetUnix * 1000)

    sunset.innerHTML = sunsetTime.toLocaleTimeString()

    let apiCoord = `https://api.openweathermap.org/data/2.5/weather?lat=${data.coord.lat - 0.3}&lon=${data.coord.lon + 0.3}&appid=${APIKEY}&units=metric&lang=uk`;
    

    const responseCoord = await fetch(apiCoord)
    const dataCoord = await responseCoord.json()

    console.log(dataCoord);

    nearbyTemp.innerHTML = `${Math.round(dataCoord.main.temp)} °C`
    nearbyCity.innerHTML = `${dataCoord.name}`
    nearbyDescription.innerHTML = `${dataCoord.weather[0].main}`
    let apiCoord2 = `https://api.openweathermap.org/data/2.5/weather?lat=${data.coord.lat + 0.3}&lon=${data.coord.lon - 0.3}&appid=${APIKEY}&units=metric&lang=uk`;
    

    const responseCoord2 = await fetch(apiCoord2)
    const dataCoord2 = await responseCoord2.json()

    console.log(dataCoord2);

    nearbyTemp2.innerHTML = `${Math.round(dataCoord2.main.temp)} °C`
    nearbyCity2.innerHTML = `${dataCoord2.name}`
    nearbyDescription2.innerHTML = `${dataCoord2.weather[0].main}`
}


sendRequest()