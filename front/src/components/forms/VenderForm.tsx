"use client";
import React, { useState,useMemo } from "react";
import type { Category } from "@/app/config/categories";

type Props = {
  categories: Category[];
};

const INITIAL = {
  name: "",
  description: "",
  price: "",
  stock: "",
  image: "",
  categoryId: "",
};

export default function VenderForm({ categories }: Props) {

  const [data, setData] = useState(INITIAL);
  const [loading, setLoading] = useState(false);

  const onChange = (k: keyof typeof data) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setData((s) => ({ ...s, [k]: e.target.value }));

  const isDirty = useMemo(
    () => JSON.stringify(data) !== JSON.stringify(INITIAL),
    [data]
  );

  const isValid = useMemo(() => {
    const nameOk = data.name.trim() !== "";
    const descOk = data.description.trim() !== "";
    const imgOk  = data.image.trim() !== "";
    const catOk  = data.categoryId.trim() !== "";
    const priceOk = Number(data.price) > 0;
    const stockOk = Number(data.stock) >= 1; 
    return nameOk && descOk && imgOk && catOk && priceOk && stockOk;
  }, [data]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    console.log("MOCK -> Publicar producto:", data);
    setTimeout(() => setLoading(false), 600); 
  };

  const onClear = () => {
    setData(INITIAL);
    console.log("MOCK -> Limpiar formulario");
  };

  return (
    <div className="bg-custom-medium min-h-[calc(100dvh-80px)] py-8 px-4">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-3xl font-poppins text-custom-dark mb-6 text-center">
          Publicá tu producto
        </h1>

        <form onSubmit={onSubmit} className="bg-custom-light rounded-xl shadow-sm border p-4 sm:p-6 grid gap-4 text-custom-dark">
          <div>
            <label className="block font-roboto mb-1">Nombre *</label>
            <input
              value={data.name}
              onChange={onChange("name")}
              className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Ej: Barra olímpica 20kg"
              maxLength={120}
            />
          </div>

          <div>
            <label className="block font-roboto mb-1">Descripción *</label>
            <textarea
              value={data.description}
              onChange={onChange("description")}
              className="w-full min-h-28 rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Características, estado, garantía, entrega, etc."
              maxLength={2000}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block font-roboto mb-1">Precio (ARS) *</label>
              <input
                type="number"
                min="0"
                inputMode="decimal"
                value={data.price}
                onChange={onChange("price")}
                onKeyDown={(e) => { if (["e","E","+","-"].includes(e.key)) e.preventDefault(); }}
                className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Ej: 250000"
              />
            </div>
          </div>

          <div>
            <label className="block font-roboto mb-1">Categoría *</label>
            <select
              value={data.categoryId}
              onChange={onChange("categoryId")}
              className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Seleccioná una categoría</option>
              {categories.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-roboto mb-1">Stock *</label>
            <input
              type="number"
              min="1"
              inputMode="numeric"
              value={data.stock}
              onChange={onChange("stock")}
              className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Ej: 1"
            />
          </div>

          <div>
            <label className="block font-roboto mb-1">Imagen (URL)</label>
            <input
              type="url"
              value={data.image}
              onChange={onChange("image")}
              className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="https://tusitio.com/imagen.jpg"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClear}
              className="px-4 py-2 rounded-xl font-poppins border text-custom-ultralight bg-red-500 hover:bg-red-600 transition cursor-pointer disabled:opacity-50"
              disabled={!isDirty || loading}
            >
              Limpiar
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-xl font-poppins bg-green-600 text-custom-ultralight hover:bg-green-700 transition cursor-pointer disabled:opacity-50"
              disabled={!isValid || loading}
            >
              {loading ? "Publicando..." : "Publicar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
