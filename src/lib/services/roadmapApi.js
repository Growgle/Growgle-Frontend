import axios from "axios";
import { apiClient } from "@/lib/apiClient";
import { careerPulseApi } from "@/lib/careerServices";

export const generateRoadmap = ({
  roadmapName,
  skills = [],
  currentExperience = '',
  targetDuration = ''
}) =>
  axios.post(`${careerPulseApi}/roadmap`, {
    roadmapName,
    skills,
    currentExperience,
    targetDuration,
  }, { timeout: 60000 });

export const listRoadmaps = (params = {}) => apiClient.get("/roadmaps", { params });

export const createRoadmap = ({
  title,
  description = '',
  totalDuration,
  completionRate = 0,
  progress = 0,
  startDate,
  phases = [],
  email,
  userId,
  ownerName,
}) =>
  apiClient.post("/roadmaps", {
    title,
    description,
    totalDuration,
    completionRate,
    progress,
    startDate,
    phases,
    email,
    userId,
    ownerName,
  });

export const getRoadmapById = (id) => apiClient.get(`/roadmaps/${id}`);

export const updateRoadmap = (id, data) => apiClient.patch(`/roadmaps/${id}`, data);

// Timer sync functions for cross-device synchronization
export const startTimerSync = (roadmapId, milestoneId, phaseId) =>
  apiClient.patch(`/roadmaps/${roadmapId}`, {
    activeTimer: {
      milestoneId,
      phaseId,
      startTime: new Date().toISOString(),
    },
  });

export const stopTimerSync = (roadmapId) =>
  apiClient.patch(`/roadmaps/${roadmapId}`, {
    activeTimer: null,
  });
