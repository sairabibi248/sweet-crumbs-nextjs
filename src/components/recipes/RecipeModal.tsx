"use client";

import { useRouter } from "next/navigation";

type RecipeModalProps = {
  children: React.ReactNode;
};

const RecipeModal = ({ children }: RecipeModalProps) => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.back()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#FBCFE8] bg-[#FDF2F8] shadow-2xl dark:border-[#2A2B30] dark:bg-[#1C1D21]"
      >
        <button
          onClick={() => router.back()}
          className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-[#C2416C] px-4 py-1.5 text-sm font-medium text-white shadow-md hover:bg-[#A8345B]"
        >
          Close
        </button>

        <div className="max-h-[85vh] overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
};

export default RecipeModal;