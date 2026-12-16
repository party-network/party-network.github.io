
function doGet() {
  return HtmlService.createHtmlOutputFromFile('forcast')
    .setTitle('The Forcast')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getWeather(city) {
  // Find city coordinates
  const geoUrl = 'https://geocoding-api.open-meteo.com/v1/search?name='
    + encodeURIComponent(city)
    + '&count=1&language=en&format=json';

  const geoResponse = UrlFetchApp.fetch(geoUrl);
  const geo = JSON.parse(geoResponse.getContentText());

  if (!geo.results || !geo.results.length) {
    throw new Error('City not found. Try another city.');
  }

  const place = geo.results[0];

  // Get weather forecast
  const weatherUrl = 'https://api.open-meteo.com/v1/forecast'
    + '?latitude=' + place.latitude
    + '&longitude=' + place.longitude
    + '&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m'
    + '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max'
    + '&timezone=auto&forecast_days=5';

  const response = UrlFetchApp.fetch(weatherUrl);
  const weather = JSON.parse(response.getContentText());

  return {
    city: place.name,
    country: place.country,
    current: weather.current,
    daily: weather.daily
  };
}
