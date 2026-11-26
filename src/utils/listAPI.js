import { apiClient } from '../services/network.service.js';
import {ApiConfig} from './configAPI.js';

export const login = async () => {
  try {
    const response = await apiClient.get(ApiConfig.LOGIN);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFRList = async (body) => {
  try {
    const response = await apiClient.post(ApiConfig.GET_FR,body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

