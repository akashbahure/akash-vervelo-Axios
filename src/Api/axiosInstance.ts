import axios from "axios";

const axiosInstance=axios.create({
    baseURL:"https://jsonplaceholder.typicode.com",
    timeout:5000,
    headers:{
        "Content-Type":"application/json"
    },
});

axiosInstance.interceptors.request.use(
    (config) =>{
        console.log("sending request", config.url);
        return config;
    },
    (error)=>{
        console.error("Request error",error);
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("recieving response",response.status);
        return response;
    },
    (error) => {
        console.error(" Response error:", error);
        if (error.response) {
          console.error("Server error:", error.response.data);
        } else if (error.request) {
          console.error("No response from server");
        }
        return Promise.reject(error);
      }
)

export default axiosInstance;

