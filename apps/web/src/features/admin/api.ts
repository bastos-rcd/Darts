import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Session } from '@darts/shared';

import { api, ApiError } from '@/lib/api';
import { queryClient } from '@/lib/query-client';

const meKey = ['admin', 'me'];
const sessionsKey = ['admin', 'sessions'];

export async function adminApi<T = void>(...args: Parameters<typeof api>) {
  try {
    return await api<T>(...args);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      queryClient.setQueryData(meKey, false);
    }
    throw error;
  }
}

export const useIsAdmin = () =>
  useQuery({
    queryKey: meKey,
    queryFn: async () => {
      try {
        await api('/admin/me');
        return true;
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return false;
        throw error;
      }
    },
  });

export function useLogin() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: (password: string) =>
      api('/admin/login', { method: 'POST', body: { password } }),
    onSuccess: () => client.setQueryData(meKey, true),
  });
}

export function useLogout() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: () => api('/admin/logout', { method: 'POST' }),
    onSuccess: () => {
      client.setQueryData(meKey, false);
      client.removeQueries({ queryKey: sessionsKey });
    },
  });
}

export const useAdminSessions = () =>
  useQuery({
    queryKey: sessionsKey,
    queryFn: () => adminApi<Session[]>('/admin/sessions'),
  });

function useSessionMutation<T>(mutationFn: (input: T) => Promise<unknown>) {
  const client = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: () =>
      Promise.all([
        client.invalidateQueries({ queryKey: sessionsKey }),
        client.invalidateQueries({ queryKey: ['sessions'] }),
      ]),
  });
}

export const useCreateSession = () =>
  useSessionMutation((name: string) =>
    adminApi('/admin/sessions', { method: 'POST', body: { name } }),
  );

export const useUpdateSession = () =>
  useSessionMutation(
    ({ id, ...body }: Partial<Session> & Pick<Session, 'id'>) =>
      adminApi(`/admin/sessions/${id}`, { method: 'PATCH', body }),
  );

export const useDeleteSession = () =>
  useSessionMutation((id: string) =>
    adminApi(`/admin/sessions/${id}`, { method: 'DELETE' }),
  );
