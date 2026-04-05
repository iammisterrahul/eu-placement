"use client";

import { useState, useTransition } from "react";
import toast from "react-hot-toast";

type FormState = {
  error?: string;
  success?: boolean;
};

export function useFormAction(
  action: (formData: FormData) => Promise<FormState>,
  successMessage = "Submitted successfully!",
  onSuccess?: () => void,
) {
  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<FormState>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const form = e.currentTarget;

    startTransition(async () => {
      const result = await action(formData);
      setState(result);
      if (result.success) {
        toast.success(successMessage);
        form.reset();
        onSuccess?.();
      }
      if (result.error) {
        toast.error(result.error);
      }
    });
  };

  return {
    isPending,
    state,
    handleSubmit,
    clearState: () => setState({}),
  };
}
