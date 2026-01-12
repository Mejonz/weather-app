export const greeting = "Hello!";

const searchForm = document.querySelector('form');

// const formInput = document.querySelector('input').value;



searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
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
            console.log(selectedLocation);
            console.log(currentDayData.temp);
            console.log(currentDayData.feelslike);
            console.log(currentDayData.uvindex);
            console.log(currentDayData.sunrise);
            console.log(currentDayData.sunset);
            console.log(currentDayData.icon);
            // console.log(currentDayData);
            // return currentDayData; 
        } catch(err) {
            console.log(err);
        } 
        
    };
    getWeather();
    // console.log(currentDayData);
    searchForm.reset(); 
});


