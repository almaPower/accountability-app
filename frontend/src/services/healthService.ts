import axios from "axios";

export interface HealthResponse {
  service: string;
  status: string;
  message: string;
}

export const checkBackendHealth = async (): Promise<HealthResponse> => {
  const response = await axios.get<HealthResponse>("api/workouts/health");

  return response.data;
};
