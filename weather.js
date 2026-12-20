//weather
const input = document.getElementById("input")
const button = document.getElementById("button")
const para = document.getElementById("para")

async function weather(city){
    let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`)
    let data = await response.json ()
    let longitude = data.results[0].longitude
    let latitude = data.results[0].latitude
    let response_1 = await fetch (`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`)
    let data_1 = await response_1.json()
    para.innerText = `The temperature in ${city} is ${data_1.current.temperature_2m}°C `
}
button.addEventListener("click",function(){
    let city = input.value
    weather(city)
})
