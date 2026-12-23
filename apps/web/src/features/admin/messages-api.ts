import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { MessageInput } from '@darts/shared';

import { adminApi } from '@/features/admin/api';

function useMessageMutation<T>(mutationFn: (input: T) => Promise<unknown>) {
  const client = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: () => client.invalidateQueries({ queryKey: ['messages'] }),
  });
}

export const useCreateMessage = () =>
  useMessageMutation((input: MessageInput) =>
    adminApi('/admin/messages', { method: 'POST', body: input }),
  );

export const useUpdateMessage = (id: number) =>
  useMessageMutation((input: MessageInput) =>
    adminApi(`/admin/messages/${id}`, { method: 'PATCH', body: input }),
  );

export const useDeleteMessage = () =>
  useMessageMutation((id: number) =>
    adminApi(`/admin/messages/${id}`, { method: 'DELETE' }),
  );
