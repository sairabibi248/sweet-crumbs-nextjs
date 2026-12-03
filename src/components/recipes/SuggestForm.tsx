"use client";

import { useActionState } from "react";
import { suggestDessert } from "@/actions/suggest";

const SuggestForm = () => {
  const [message, formAction, isPending] = useActionState(suggestDessert, "");

  return (
    <form action={formAction} className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <input
        name="dessert"
        placeholder="Suggest a dessert..."
        className="h-10 rounded-md border border-gray-300 px-3 text-sm dark:border-[#2A2B30] dark:bg-[#1C1D21]"
      />
      <button
        type="submit"
        disabled={isPending}
        className="h-10 cursor-pointer rounded-md bg-[#C2416C] px-4 text-sm font-medium text-white hover:bg-[#A8345B] disabled:opacity-60"
      >
        {isPending ? "Sending..." : "Suggest"}
      </button>
      {message && <p className="text-sm text-[#7a5c43]">{message}</p>}
    </form>
  );
};

export default SuggestForm;