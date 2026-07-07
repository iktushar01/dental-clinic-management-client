"use client";

import { Patient } from "../types";

interface PatientTableProps {
  data: Patient[];
}

export const PatientTable = ({ data }: PatientTableProps) => {
  if (data.length === 0) {
    return <p className="rounded-md border p-6 text-sm text-muted-foreground">No patients found.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="w-full text-sm">
        <thead className="bg-muted/40">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Patient ID</th>
            <th className="px-4 py-3 text-left font-medium">Name</th>
            <th className="px-4 py-3 text-left font-medium">Email</th>
            <th className="px-4 py-3 text-left font-medium">Phone</th>
            <th className="px-4 py-3 text-left font-medium">Blood Group</th>
          </tr>
        </thead>
        <tbody>
          {data.map((patient) => (
            <tr key={patient.id} className="border-t">
              <td className="px-4 py-3">{patient.patientId}</td>
              <td className="px-4 py-3">{patient.name}</td>
              <td className="px-4 py-3">{patient.email}</td>
              <td className="px-4 py-3">{patient.contactNumber ?? "-"}</td>
              <td className="px-4 py-3">{patient.bloodGroup ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
