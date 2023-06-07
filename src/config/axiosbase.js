import axios from "axios";

const instance = axios.create({
    baseURL: `http://192.168.230.118:3001/`,
})
export default instance