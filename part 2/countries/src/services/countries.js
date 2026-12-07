import axios from 'axios'

const api = `https://studies.cs.helsinki.fi/restcountries/api`

const getAll = () => {
    return axios.get(`${api}/all`).then(response => response.data)
}

const getByName = (name) => {
    return axios.get(`${api}/name/${name}`).then(response => response.data)
}

export default { getAll, getByName }