import { CreatePatientPayload, PatientListResponse } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1";

export const getPatients = async (searchTerm?: string): Promise<PatientListResponse> => {
  const params = new URLSearchParams({ page: "1", limit: "10" });
  if (searchTerm) params.set("searchTerm", searchTerm);

  const response = await fetch(`${API_BASE_URL}/patients?${params.toString()}`, {
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch patients");
  }

  return response.json();
};

export const createPatient = async (payload: CreatePatientPayload) => {
  const response = await fetch(`${API_BASE_URL}/patients`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const parsedError = await response.json().catch(() => null);
    throw new Error(parsedError?.message ?? "Failed to create patient");
  }

  return response.json();
};
