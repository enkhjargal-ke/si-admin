import axios from "axios";

const instance = axios.create({
    // baseURL: `http://192.168.230.118:3001/`,
    baseURL: `https://config-service.siro.mn/`,
})
export default instance