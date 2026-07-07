export type Gender = "MALE" | "FEMALE" | "OTHER";

export interface Patient {
  id: string;
  patientId: string;
  name: string;
  email: string;
  contactNumber: string | null;
  address: string | null;
  gender: Gender | null;
  bloodGroup: string | null;
  createdAt: string;
}

export interface PatientListResponse {
  success: boolean;
  message: string;
  data: Patient[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreatePatientPayload {
  name: string;
  email: string;
  password: string;
  contactNumber?: string;
  address?: string;
  gender?: Gender;
}
