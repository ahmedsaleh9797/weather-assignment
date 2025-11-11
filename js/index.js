const today = new Date();


const item1Day = document.querySelector('.today-day');
const item1Date = document.querySelector('.today-date');
item1Day.textContent = today.toLocaleDateString('en-US', { weekday: 'long' });
item1Date.textContent = today.toLocaleDateString('en-US');

const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const item2Day = document.querySelector('.tomorrow-day');
item2Day.textContent = tomorrow.toLocaleDateString('en-US', { weekday: 'long' });

const dayAfterTomorrow = new Date(today);

dayAfterTomorrow.setDate(today.getDate() + 2);
const item3Day = document.querySelector('.day-after-tomorrow');
item3Day.textContent = dayAfterTomorrow.toLocaleDateString('en-US', { weekday: 'long' });



async function displayData(city) {
    if (!city) return; 

    const response = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=389bd26b38ea4b46bf2215854242609&q=${city}&days=3`);
    const data = await response.json();

    const today = new Date();

    const todayDay = document.querySelector('.today-day');

    const todayDate = document.querySelector('.today-date');
    const cityName = document.querySelector('.item1 h3');
    const currentTemp = document.querySelector('.item1 h2');
    const currentCondition = document.querySelector('.item1 h4');

    
    todayDay.textContent = today.toLocaleDateString('en-US', { weekday: 'long' });
    todayDate.textContent = today.toLocaleDateString('en-US');
    cityName.textContent = data.location.name;
    currentTemp.textContent = `${data.current.temp_c}°C`;
    currentCondition.textContent = data.current.condition.text;

    
    const tomorrowData = data.forecast.forecastday[1];
    const tomorrowDay = new Date(today);
    tomorrowDay.setDate(today.getDate() + 1);
    document.querySelector('.tomorrow-day').textContent = tomorrowDay.toLocaleDateString('en-US', { weekday: 'long' });
    document.querySelector('.item2 h3').textContent = `${tomorrowData.day.maxtemp_c}°C`;
    document.querySelector('.item2 h5').textContent = `${tomorrowData.day.mintemp_c}°C`;
    document.querySelector('.item2 h6').textContent = tomorrowData.day.condition.text;

    
    const dayAfterTomorrowData = data.forecast.forecastday[2];
    const dayAfterTomorrow = new Date(today);
    dayAfterTomorrow.setDate(today.getDate() + 2);
    document.querySelector('.day-after-tomorrow').textContent = dayAfterTomorrow.toLocaleDateString('en-US', { weekday: 'long' });
    document.querySelector('.item3 h3').textContent = `${dayAfterTomorrowData.day.maxtemp_c}°C`;
    document.querySelector('.item3 h5').textContent = `${dayAfterTomorrowData.day.mintemp_c}°C`;
    document.querySelector('.item3 h6').textContent = dayAfterTomorrowData.day.condition.text;
}


document.querySelector('.my-input').addEventListener('input', (event) => {
    const city = event.target.value; 
    displayData(city); 
});
