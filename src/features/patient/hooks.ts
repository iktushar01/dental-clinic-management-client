"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createPatient, getPatients } from "./api";
import { CreatePatientPayload } from "./types";

export const patientKeys = {
  all: ["patients"] as const,
  list: (searchTerm: string) => [...patientKeys.all, "list", searchTerm] as const,
};

export const usePatientList = (searchTerm: string) => {
  return useQuery({
    queryKey: patientKeys.list(searchTerm),
    queryFn: () => getPatients(searchTerm),
  });
};

export const useCreatePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePatientPayload) => createPatient(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: patientKeys.all });
    },
  });
};
