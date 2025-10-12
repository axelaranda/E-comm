export type Category = { id: number; name: string };

export const CATEGORIES: Category[] = [
  { id: 1,  name: "Máquinas de gimnasio" },
  { id: 2,  name: "Elementos de fitness" },
  { id: 3,  name: "Suplementos" },
  { id: 4,  name: "Alimentación saludable" },
  { id: 5,  name: "Cursos" },
  { id: 6,  name: "Libros" },
  { id: 7,  name: "Indumentaria sport" },
  { id: 8,  name: "Elementos deportivos" },
  { id: 9,  name: "Tecnología" },
  { id: 10, name: "Aromaterapia" },
  { id: 11, name: "Skincare" },
  { id: 12, name: "Apps" },
];

export function isStocklessCategory(name: string) {
  return name === "Apps" || name === "Cursos";
}

export function getCategoryById(id: number) {
  return CATEGORIES.find((c) => c.id === id);
}

