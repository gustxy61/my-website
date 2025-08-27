import axios from 'axios';

const API_BASE_URL = '/api';

export const fetchProjects = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/projects`);
        return response.data;
    } catch (error) {
        console.error('Error fetching projects:', error);
        throw error;
    }
};

export const fetchExperiments = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/experiments`);
        return response.data;
    } catch (error) {
        console.error('Error fetching experiments:', error);
        throw error;
    }
};

export const fetchTools = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/tools`);
        return response.data;
    } catch (error) {
        console.error('Error fetching tools:', error);
        throw error;
    }
};