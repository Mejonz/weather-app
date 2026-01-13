export const greeting = "Hello!";
import snowIcon from './icons/snow.png';
import rainIcon from './icons/rain.png';
import fogIcon from './icons/fog.png';
import windIcon from './icons/wind.png';
import cloudIcon from './icons/cloudy.png';
import sunIcon from './icons/sun.png';
import moonIcon from './icons/moon.png';


const searchForm = document.querySelector('form');
const containerDiv = document.querySelector('.container');

// const formInput = document.querySelector('input').value;



searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    containerDiv.innerHTML = '';
    const selectedLocation = document.querySelector("#enterLocation").value;
    // console.log(selectedLocation);
    async function getWeather() {
        const urlFirstPart = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';
        const urlLastPart = '?unitGroup=metric&include=days%2Ccurrent%2Calerts&key=GU94ZWVPGFW7A9TGL54VY44FM&contentType=json';
        try {
            const response = await fetch (urlFirstPart + selectedLocation + urlLastPart);
            // const response = await fetch ('https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/sydney?unitGroup=metric&include=days%2Ccurrent%2Calerts&key=GU94ZWVPGFW7A9TGL54VY44FM&contentType=json');
            const weatherData = await response.json();
            const currentDayData = weatherData.currentConditions;
            const fifteenDaysData = weatherData.days;
            // const containerDiv = document.querySelector('.container');
            // const forecastDiv = document.querySelector('.forecastData');

            const todaysDataDiv = document.createElement('div');
            todaysDataDiv.classList.add('todaysData');
            containerDiv.appendChild(todaysDataDiv);

            const cityDiv = document.createElement('h2');
            cityDiv.classList.add('city');
            todaysDataDiv.appendChild(cityDiv);

            const image = document.createElement('img');
            image.id = 'todayIcon';
            todaysDataDiv.appendChild(image);

            const currentTimeDiv = document.createElement('p');
            currentTimeDiv.id = 'currentTime';
            todaysDataDiv.appendChild(currentTimeDiv);

            const tempDiv = document.createElement('p');
            tempDiv.id = 'temp';
            todaysDataDiv.appendChild(tempDiv);

            const feelsLikeDiv = document.createElement('p');
            feelsLikeDiv.id = 'feelsLike';
            todaysDataDiv.appendChild(feelsLikeDiv);

            const tempMinDiv = document.createElement('p');
            tempMinDiv.id = 'tempMin';
            todaysDataDiv.appendChild(tempMinDiv);

            const tempMaxDiv = document.createElement('p');
            tempMaxDiv.id = 'tempMax';
            todaysDataDiv.appendChild(tempMaxDiv);

            const UVDiv = document.createElement('p');
            UVDiv.id = 'uvIndex';
            todaysDataDiv.appendChild(UVDiv);

            const sunriseDiv = document.createElement('p');
            sunriseDiv.id = 'sunrise';
            todaysDataDiv.appendChild(sunriseDiv);

            const sunsetDiv = document.createElement('p');
            sunsetDiv.id = 'sunset';
            todaysDataDiv.appendChild(sunsetDiv);

            function selectIcon(imageLocation, dataSource) {
                if (dataSource == 'snow') {
                    imageLocation.src = snowIcon;
                }

                else if (dataSource == 'rain') {
                    imageLocation.src = rainIcon;
                }

                else if (dataSource == 'fog') {
                    imageLocation.src = fogIcon;
                }

                else if (dataSource == 'wind') {
                    imageLocation.src = windIcon;
                }

                else if (dataSource == 'cloudy' || dataSource == 'partly-cloudy-day' || dataSource == 'partly-cloudy-night') {
                    imageLocation.src = cloudIcon;
                }

                else if (dataSource == 'clear-day') {
                    imageLocation.src = sunIcon;
                }

                else if (dataSource == 'clear-night') {
                    imageLocation.src = moonIcon;
                }

                else {
                    imageLocation.src = "#";
                }
            };
            selectIcon(image, currentDayData.icon);

            cityDiv.textContent = selectedLocation;
            currentTimeDiv.textContent = "Date: " + fifteenDaysData[0].datetime;
            tempDiv.textContent = "Temperature: " + currentDayData.temp + "\u00B0C";
            feelsLikeDiv.textContent = "Feels like: " + currentDayData.feelslike + "\u00B0C";
            tempMinDiv.textContent = "Min Temp: " + fifteenDaysData[0].tempmin + "\u00B0C";
            tempMaxDiv.textContent = "Max Temp: " + fifteenDaysData[0].tempmax + "\u00B0C";
            UVDiv.textContent = "UV Index: " + currentDayData.uvindex;
            sunriseDiv.textContent = "Sunrise: " + currentDayData.sunrise;
            sunsetDiv.textContent = "Sunset: " + currentDayData.sunset;
            // console.log(selectedLocation);
            // console.log(currentDayData);
            // console.log(fifteenDaysData);
            // forecastDiv.innerHTML = '';

            const forecastDiv = document.createElement('div');
            forecastDiv.classList.add('forecastData');
            containerDiv.appendChild(forecastDiv);

            for (let i = 1; i < fifteenDaysData.length; i++) {
                // console.log(fifteenDaysData[i]);
                const forecastDayDiv = document.createElement('div');
                forecastDayDiv.classList.add('forecastDayDiv');
                forecastDiv.appendChild(forecastDayDiv);

                const forecastDate = document.createElement('p');
                forecastDayDiv.appendChild(forecastDate);
                forecastDate.textContent = "Date: " + fifteenDaysData[i].datetime;
                
                const forecastIcon = document.createElement('img');
                forecastIcon.classList.add('forecastIcon');
                forecastDayDiv.appendChild(forecastIcon);
                selectIcon(forecastIcon, fifteenDaysData[i].icon);

                const forecastDayMinTemp = document.createElement('p');
                forecastDayMinTemp.textContent = "Min Temp: " + fifteenDaysData[i].tempmin + "\u00B0C";
                forecastDayDiv.appendChild(forecastDayMinTemp);

                const forecastDayMaxTemp = document.createElement('p');
                forecastDayMaxTemp.textContent = "Max Temp: " + fifteenDaysData[i].tempmax + "\u00B0C";
                forecastDayDiv.appendChild(forecastDayMaxTemp);
            }
        } catch(err) {
            console.log(err);
        } 
        
    };
    getWeather();
    // console.log(currentDayData);
    searchForm.reset(); 
});


