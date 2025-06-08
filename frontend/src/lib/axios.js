import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "http://localhost:8000/api/v1",
    withCredentials: true
});


// const instance = axios.create({
//     baseURL: 'https://api.example.com',
//   });
  
//   // Set token globally
//   instance.defaults.headers.common['Authorization'] = `Bearer ${AUTH_TOKEN}`;
  
//   // All requests below automatically include the Authorization header
//   instance.get('/protected-route');
//   instance.post('/submit', data);