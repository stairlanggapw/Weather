const cityInput = document.querySelector('.city-input')
const searchBtn = document.querySelector('.search-btn')

const weatherInfo = document.querySelector('.weather-info')
const searchCity = document.querySelector('.search-city')
const notFound = document.querySelector('.not-found')

const countryTxt = document.querySelector('.country-txt')
const tempTxt = document.querySelector('.temp-txt')
const conditionTxt = document.querySelector('.condition-txt')
const humidityValue = document.querySelector('.humidity-value')
const windValue = document.querySelector('.wind-value')
const currentDateTxt = document.querySelector('.current-date-txt')

const apiKey = 'f8f68b71006ac3a21c9e0c07b8b01791'

searchBtn.addEventListener('click', () => {
    if (cityInput.value.trim() !== '') {
        updateWeatherInfo(cityInput.value)
        cityInput.value = ''
        cityInput.blur()
    }
})

cityInput.addEventListener('keydown', (event) => {
    if (
        event.key === 'Enter' &&
        cityInput.value.trim() !== ''
    ) {
        updateWeatherInfo(cityInput.value)
        cityInput.value = ''
        cityInput.blur()
    }
})

async function getFetchData(endPoint, city) {
    const apiUrl =
        `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`

    const response = await fetch(apiUrl)

    return response.json()
}

function getCurrentDate() {
    const currentDate = new Date()

    return currentDate.toLocaleDateString('en-US', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
    })
}

async function updateWeatherInfo(city) {
    const weatherData = await getFetchData('weather', city)

    console.log(weatherData)

    if (weatherData.cod != 200) {
        weatherInfo.style.display = 'none'
        searchCity.style.display = 'none'
        notFound.style.display = 'flex'
        return
    }

    weatherInfo.style.display = 'block'
    searchCity.style.display = 'none'
    notFound.style.display = 'none'

    countryTxt.textContent = weatherData.name

    tempTxt.textContent =
        `${Math.round(weatherData.main.temp)} °C`

    conditionTxt.textContent =
        weatherData.weather[0].main

    humidityValue.textContent =
        `${weatherData.main.humidity}%`

    windValue.textContent =
        `${weatherData.wind.speed} M/s`

    currentDateTxt.textContent =
        getCurrentDate()
}