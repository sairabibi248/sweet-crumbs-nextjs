export const dictionaries = {
  en: {
    recipesTitle: "Dessert Recipes",
    loading: "Loading recipes...",
    switchTo: "Chinese",
  },
  zh: {
    recipesTitle: "甜点食谱",
    loading: "正在加载食谱...",
    switchTo: "English",
  },
};

export type Lang = keyof typeof dictionaries;

export const isLang = (value: string | undefined): value is Lang => {
  return value === "en" || value === "zh";
};