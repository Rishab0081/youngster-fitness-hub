export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function getBmiCategory(bmi: number) {
  if (!Number.isFinite(bmi) || bmi <= 0) return "";
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Healthy";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

export function getBmiTone(category: string) {
  if (category === "Healthy") return "text-emerald-300";
  if (category === "Underweight") return "text-sky-300";
  if (category === "Overweight") return "text-gold-300";
  if (category === "Obese") return "text-ember-300";
  return "text-white";
}
