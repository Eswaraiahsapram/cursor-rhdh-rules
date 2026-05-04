import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryResult,
} from '@tanstack/react-query';
import { useApi } from '@backstage/core-plugin-api';
import { myScorecardApiRef } from '../api/types';
import type {
  ScorecardListResponse,
  ScorecardCreateRequest,
  ScorecardUpdateRequest,
} from '@red-hat-developer-hub/backstage-plugin-my-scorecard-common';

export const useScorecards = (): UseQueryResult<
  ScorecardListResponse,
  Error
> => {
  const api = useApi(myScorecardApiRef);
  return useQuery({
    queryKey: ['my-scorecard', 'scorecards'],
    queryFn: () => api.getScorecards(),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useCreateScorecard = () => {
  const api = useApi(myScorecardApiRef);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ScorecardCreateRequest) => api.createScorecard(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-scorecard'] });
    },
  });
};

export const useUpdateScorecard = () => {
  const api = useApi(myScorecardApiRef);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ScorecardUpdateRequest }) =>
      api.updateScorecard(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-scorecard'] });
    },
  });
};

export const useDeleteScorecard = () => {
  const api = useApi(myScorecardApiRef);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deleteScorecard(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-scorecard'] });
    },
  });
};
