import axios from 'axios'

const api = `https://api.openweathermap.org/data/2.5/weather?appid=${import.meta.env.VITE_WEATHER_API}`

const getWeather = (lat, lon) => {
    return axios.get(`${api}&lat=${lat}&lon=${lon}`).then(response => response.data)
}

export default { getWeather }