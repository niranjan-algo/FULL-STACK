import axios from "axios"

const API = axios.create({
    baseURL: "https://full-stack-1kd7.vercel.app/"
});

export default API;