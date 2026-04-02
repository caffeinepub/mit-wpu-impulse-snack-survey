import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { SurveyResponse } from "../backend.d";
import { useActor } from "./useActor";

export function useResponseCount() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["responseCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getResponseCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useResponses() {
  const { actor, isFetching } = useActor();
  return useQuery<SurveyResponse[]>({
    queryKey: ["responses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getResponses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitResponse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      fullName,
      contact,
      responseData,
    }: {
      fullName: string;
      contact: string;
      responseData: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitResponse(fullName, contact, responseData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["responseCount"] });
    },
  });
}
