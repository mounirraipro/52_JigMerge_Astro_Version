export const brandAccentClass = "accent-green";

export const getCategoryAccentClass = (name: string) => {
  const key = name.toLowerCase();
  const collectionMatch = key.match(/collection\s+(\d+)/);
  if (collectionMatch) {
    const collectionId = Number(collectionMatch[1]);
    if (collectionId <= 7) return "accent-coral";
    if (collectionId <= 13) return "accent-green";
    return "accent-gold";
  }
  if (key === "animals") return "accent-red";
  if (key === "art") return "accent-clay";
  if (key === "cities") return "accent-violet";
  if (key === "food") return "accent-gold";
  if (key === "nature") return "accent-green";
  if (key === "space") return "accent-blue";
  if (key === "fantasy") return "accent-violet";
  return brandAccentClass;
};
