import axios from "axios";

export const calamusPhone = axios.create({
  baseURL: "http://trendyphone.calamuseducation.com/api",
});
