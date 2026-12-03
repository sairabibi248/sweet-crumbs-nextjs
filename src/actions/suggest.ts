"use server";

export async function suggestDessert(prevState: string, formData: FormData) {
  const name = formData.get("dessert") as string;

  if (!name || name.trim() === "") {
    return "Please write a dessert name";
  }

  console.log("New dessert suggestion:", name);

  return `Thank you! "${name}" has been suggested`;
}