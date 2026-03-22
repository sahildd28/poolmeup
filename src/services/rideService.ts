import { apiClient } from './api';
import { RideHistory, PoolRequest, ApiResponse, PaginatedResponse } from '@/types/models';
import { rideHistory, pendingRequests } from '@constants/mockData';

export const rideService = {
  getRideHistory: async (userId: string): Promise<RideHistory[]> => {
    // const { data } = await apiClient.get<ApiResponse<RideHistory[]>>(`/users/${userId}/rides`);
    // return data.data;
    return Promise.resolve(rideHistory);
  },

  requestSeat: async (hostId: string, requesterId: string): Promise<PoolRequest> => {
    const { data } = await apiClient.post<ApiResponse<PoolRequest>>('/requests', {
      hostId, requesterId,
    });
    return data.data;
  },

  respondToRequest: async (
    requestId: string,
    response: 'accepted' | 'declined',
  ): Promise<void> => {
    await apiClient.patch(`/requests/${requestId}`, { status: response });
  },

  getPendingRequests: async (hostId: string): Promise<PoolRequest[]> => {
    // const { data } = await apiClient.get<ApiResponse<PoolRequest[]>>(`/hosts/${hostId}/requests`);
    // return data.data;
    return Promise.resolve(pendingRequests);
  },
};
