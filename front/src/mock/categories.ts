export type Category = { categoryId: number; name: string };

export const CATEGORIES: Category[] = [
  { categoryId: 1,  name: "Máquinas de gimnasio" },
  { categoryId: 2,  name: "Elementos de fitness" },
  { categoryId: 3,  name: "Suplementos" },
  { categoryId: 4,  name: "Alimentación saludable" },
  { categoryId: 5,  name: "Cursos" },
  { categoryId: 6,  name: "Libros" },
  { categoryId: 7,  name: "Indumentaria sport" },
  { categoryId: 8,  name: "Elementos deportivos" },
  { categoryId: 9,  name: "Tecnología" },
  { categoryId: 10, name: "Aromaterapia" },
  { categoryId: 11, name: "Skincare" },
  { categoryId: 12, name: "Apps" },
];

export function isStocklessCategory(name: string) {
  return name === "Apps" || name === "Cursos";
}

export function getCategoryById(categoryId: number) {
  return CATEGORIES.find((c) => c.categoryId === categoryId);
}

