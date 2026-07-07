"use client";

import { useState } from "react";
import { PatientForm } from "./patient-form";
import { PatientTable } from "./patient-table";
import { usePatientList } from "../hooks";

export const PatientManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const patientListQuery = usePatientList(searchTerm);

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Patient Management</h1>
        <p className="text-sm text-muted-foreground">
          Manage patient profiles with search, validation, and reusable list patterns.
        </p>
      </header>

      <PatientForm />

      <div className="space-y-3">
        <input
          className="w-full rounded-md border px-3 py-2"
          placeholder="Search by patient id, name, email, or phone"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        {patientListQuery.isLoading ? <p className="text-sm">Loading patients...</p> : null}
        {patientListQuery.isError ? (
          <p className="text-sm text-red-500">Unable to load patients at the moment.</p>
        ) : null}
        {patientListQuery.data ? <PatientTable data={patientListQuery.data.data} /> : null}
      </div>
    </section>
  );
};
