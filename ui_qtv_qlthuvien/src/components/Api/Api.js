import axios from 'axios';
const Api = axios.create({
    baseURL : 'https://localhost:7143/api/'
})
export default Api;