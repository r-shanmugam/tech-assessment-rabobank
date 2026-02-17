import type { Launch } from '../types';

const API_URL = 'https://api.spacexdata.com/v5/launches';

export const getAllLaunches = async (): Promise<Launch[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch launches');
  }
  return response.json();
};
