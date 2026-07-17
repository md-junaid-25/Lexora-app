import client from './client.js';

export const registerRequest = (data) => client.post('/auth/register', data).then((r) => r.data);
export const loginRequest = (data) => client.post('/auth/login', data).then((r) => r.data);
export const fetchProfile = () => client.get('/auth/me').then((r) => r.data);
export const updateProfileRequest = (data) => client.patch('/auth/me', data).then((r) => r.data);
