import fetch from 'node-fetch';

const API_URL = 'https://devapi.qweather.com/v7/weather/now';

export class WeatherService {
  async getWeather(location: string) {
    if (!process.env.WEATHER_API_KEY) {
      throw new Error('Missing WEATHER_API_KEY');
    }

    const url = new URL(API_URL);
    url.searchParams.set('location', location);
    url.searchParams.set('key', process.env.WEATHER_API_KEY);

    const response = await fetch(url);
    return response.json();
  }
}

