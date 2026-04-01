

import axios from "axios";
const instance = axios.create({
    baseURL: "https://fakestoreapi.com/",
    // withCredentials: true
})
instance.interceptors.request.use(function (config) {
    // Do something before request is sent
    console.log("requrest--->",config)
    return config;
  });

// Add a response interceptor
instance.interceptors.response.use(function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    console.log("response---->", response.data)
    return response;
  });

  export default instance