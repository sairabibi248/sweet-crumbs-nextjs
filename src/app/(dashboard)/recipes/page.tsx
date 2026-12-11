import { Suspense } from "react";
import { cookies } from "next/headers";
import { getDesserts } from "@/api/recipes";
import RecipeList from "@/components/recipes/RecipeList";
import LanguageToggle from "@/components/recipes/LanguageToggle";
import SuggestForm from "@/components/recipes/SuggestForm";
import { dictionaries, isLang } from "@/lib/dictionaries";

export const dynamic = "force-dynamic";

async function RecipeSection() {
  const recipes = await getDesserts();
  return <RecipeList recipes={recipes} />;
}

export default async function RecipesPage() {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get("lang")?.value;
  const lang = isLang(cookieLang) ? cookieLang : "en";
  const t = dictionaries[lang];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{t.recipesTitle}</h2>
        <LanguageToggle lang={lang} label={t.switchTo} />
      </div>
      <SuggestForm />
      <Suspense fallback={<p className="text-center">{t.loading}</p>}>
        <RecipeSection />
      </Suspense>
    </div>
  );
}
