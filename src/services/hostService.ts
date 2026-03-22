import { apiClient } from './api';
import { Host, ApiResponse, PaginatedResponse } from '@/types/models';
import { activeHosts } from '@constants/mockData';

export const hostService = {
  // GET /hosts?zone=Powai+IT+Park&company=TCS
  getActiveHosts: async (zone: string, company: string): Promise<Host[]> => {
    // TODO: replace with real call
    // const { data } = await apiClient.get<ApiResponse<Host[]>>('/hosts', { params: { zone, company } });
    // return data.data;
    return Promise.resolve(activeHosts);
  },

  // POST /hosts  — go live as a host
  createHost: async (payload: Partial<Host>): Promise<Host> => {
    const { data } = await apiClient.post<ApiResponse<Host>>('/hosts', payload);
    return data.data;
  },

  // PATCH /hosts/:id  — update departure time, seat count etc.
  updateHost: async (hostId: string, payload: Partial<Host>): Promise<Host> => {
    const { data } = await apiClient.patch<ApiResponse<Host>>(`/hosts/${hostId}`, payload);
    return data.data;
  },

  // DELETE /hosts/:id  — go offline
  goOffline: async (hostId: string): Promise<void> => {
    await apiClient.delete(`/hosts/${hostId}`);
  },
};
