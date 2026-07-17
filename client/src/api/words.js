import client from './client.js';

export const fetchWords = () => client.get('/words').then((r) => r.data);
export const createWordRequest = (data) => client.post('/words', data).then((r) => r.data);
export const updateWordRequest = (id, data) => client.patch(`/words/${id}`, data).then((r) => r.data);
export const reviewWordRequest = (id, result) => client.patch(`/words/${id}/review`, { result }).then((r) => r.data);
export const deleteWordRequest = (id) => client.delete(`/words/${id}`);
