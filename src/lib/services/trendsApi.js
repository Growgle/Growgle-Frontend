import axios from "axios";
import { careerPulseApi } from "@/lib/careerServices";

const trendsClient = axios.create({
  baseURL: careerPulseApi,
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

export const getTrends = (params = {}) => trendsClient.get("/trends", { params });

export const getOverview = (params = {}) => trendsClient.get("/overview", { params });
