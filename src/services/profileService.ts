import { api } from '@/lib/api';

export interface ProfileData {
  height: number;
  weight: number;
  targetDietDaily: number;
  levelActivity: string;
}

export async function getProfile() {
  const response = await api.get('/profile');

  return response.data;
}

export async function updateProfile(
  data: ProfileData,
) {
  const response = await api.put(
    '/profile',
    data,
  );

  return response.data;
}