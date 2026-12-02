"use client";

import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/dictionaries";

type LanguageToggleProps = {
  lang: Lang;
  label: string;
};

const LanguageToggle = ({ lang, label }: LanguageToggleProps) => {
  const router = useRouter();

  const changeLanguage = () => {
   const newLang = lang === "en" ? "zh" : "en";
    document.cookie = `lang=${newLang}; path=/; max-age=31536000`;
    router.refresh();
  };

  return (
    <button
      onClick={changeLanguage}
      className="cursor-pointer rounded-md bg-[#C2416C] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#A8345B]"
    >
      {label}
    </button>
  );
};

export default LanguageToggle;