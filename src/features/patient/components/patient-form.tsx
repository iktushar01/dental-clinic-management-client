"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { CreatePatientFormValues, createPatientSchema } from "../schema";
import { useCreatePatient } from "../hooks";

export const PatientForm = () => {
  const createPatientMutation = useCreatePatient();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePatientFormValues>({
    resolver: zodResolver(createPatientSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      contactNumber: "",
      address: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    await createPatientMutation.mutateAsync({
      ...values,
      contactNumber: values.contactNumber || undefined,
      address: values.address || undefined,
    });
    reset();
  });

  return (
    <form onSubmit={onSubmit} className="grid gap-3 rounded-md border p-4">
      <h2 className="text-base font-semibold">Create Patient</h2>
      <input className="rounded-md border px-3 py-2" placeholder="Full name" {...register("name")} />
      {errors.name ? <p className="text-xs text-red-500">{errors.name.message}</p> : null}

      <input className="rounded-md border px-3 py-2" placeholder="Email" {...register("email")} />
      {errors.email ? <p className="text-xs text-red-500">{errors.email.message}</p> : null}

      <input
        className="rounded-md border px-3 py-2"
        placeholder="Password"
        type="password"
        {...register("password")}
      />
      {errors.password ? <p className="text-xs text-red-500">{errors.password.message}</p> : null}

      <input className="rounded-md border px-3 py-2" placeholder="Contact number" {...register("contactNumber")} />
      {errors.contactNumber ? <p className="text-xs text-red-500">{errors.contactNumber.message}</p> : null}

      <input className="rounded-md border px-3 py-2" placeholder="Address" {...register("address")} />
      {errors.address ? <p className="text-xs text-red-500">{errors.address.message}</p> : null}

      <select className="rounded-md border px-3 py-2" {...register("gender")}>
        <option value="">Select gender</option>
        <option value="MALE">Male</option>
        <option value="FEMALE">Female</option>
        <option value="OTHER">Other</option>
      </select>

      <Button type="submit" disabled={createPatientMutation.isPending}>
        {createPatientMutation.isPending ? "Creating..." : "Create Patient"}
      </Button>
      {createPatientMutation.isError ? (
        <p className="text-xs text-red-500">
          {createPatientMutation.error instanceof Error
            ? createPatientMutation.error.message
            : "Failed to create patient"}
        </p>
      ) : null}
    </form>
  );
};
