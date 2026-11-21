import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    headers: {
        "Content-Type": "application/json"
    }
});

export const checkBackend = async () => {
    try {
        const response = await API.get("/health");
        return response.data;
    } catch (error) {
        console.error("Backend connection failed:", error);
        throw error;
    }
};

export const getRecommendations = async (preferences) => {
    const response = await API.post(
        "/api/recommendations",
        preferences
    );

    return response.data;
};

export default API;