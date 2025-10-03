"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { isStocklessCategory } from "../../app/config/categories";
import type { Category } from "../../app/config/categories";
import { useToast } from "@/components/ToastProvider";

type ProductCreate = {
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  categoryId: number;
};

function getErrorMessage(err: unknown) {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Error desconocido";
}

export default function VenderForm({ categories, baseUrl }: { categories: Category[]; baseUrl: string }) {

  const router = useRouter();
  const { success, error, warning } = useToast();

  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: "",
    categoryId: "",
  });

  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const selectedCategory = useMemo(
    () => categories.find((c) => String(c.id) === data.categoryId),
    [categories, data.categoryId]
  );

  const hideStock = useMemo(() => {
     return selectedCategory ? isStocklessCategory(selectedCategory.name) : false;
  }, [selectedCategory]);

  const errors = useMemo(() => {

    const e: Record<string, string> = {};
    if (!data.name.trim()) e.name = "El nombre es obligatorio";
    if (!data.description.trim()) e.description = "La descripción es obligatoria";
    const price = toNumber(data.price);
    if (price === null || price <= 0) e.price = "Ingresá un precio válido (mayor a 0)";
    if (!data.categoryId) e.categoryId = "Seleccioná una categoría";
       if (!hideStock) {
      const stock = toInt(data.stock);
      if (!data.stock) e.stock = "Ingresá el stock disponible";
      if (stock === null || stock < 0) e.stock = "Ingresá un stock válido (1 o más)";
    }
    if (data.image && !/^https?:\/\//i.test(data.image)) e.image = "La URL debe comenzar con http(s)://";
    if (!data.image) e.image = "Ingresá una imagen"
    return e;
  }, [data, hideStock]);

  const isValid = Object.keys(errors).length === 0;

  function onChange<K extends keyof typeof data>(k: K, v: (typeof data)[K]) {
    setData((s) => ({ ...s, [k]: v }));
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setTouched({ name: true, description: true, price: true, stock: true, image: true, categoryId: true });

    if (!isValid) {
      warning("Revisá los campos marcados en rojo");
      return;
    }

    const body: ProductCreate = {
      name: data.name.trim(),
      description: data.description.trim(),
      price: toNumber(data.price) ?? 0,
      stock: hideStock ? 0 : toInt(data.stock) ?? 0,
      image: data.image,
      categoryId: Number(data.categoryId),
    };

    try {
      setLoading(true);
      const res = await fetch(`${baseUrl}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

         if (!res.ok) {
        const msg = await safeMsg(res);
        throw new Error(msg || `Error ${res.status}`);
      }

          let productId: string | number | null = null;
    const loc = res.headers.get("Location");
    if (loc) {
      const segs = loc.split("/").filter(Boolean);
      productId = segs[segs.length - 1];
    } else {
      const j = await res.json().catch(() => null);
      productId = j?.id ?? j?.product?.id ?? null;
    }

      success("Producto publicado exitosamente 🎉");

         if (productId != null) {
      router.push(`/products/${productId}`);
    } else {
      router.push("/product?created=1");
    } 
  }
    catch (err: unknown) {
      error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-custom-medium min-h-[calc(100dvh-80px)] py-8 px-4">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-3xl font-poppins text-custom-dark mb-6 text-center">Publicá tu producto</h1>

        <form onSubmit={onSubmit} className="bg-custom-light rounded-xl shadow-sm border p-4 sm:p-6 grid gap-4 text-custom-dark">
          
          <div>
            <label className="block font-roboto mb-1">Nombre *</label>
            <input
              value={data.name}
              onChange={(e) => onChange("name", e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Ej: Barra olímpica 20kg"
              maxLength={120}
            />
            {touched.name && errors.name && <p className="text-red-600 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block font-roboto mb-1">Descripción *</label>
            <textarea
              value={data.description}
              onChange={(e) => onChange("description", e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, description: true }))}
              className="w-full min-h-28 rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Características, estado, garantía, entrega, etc."
              maxLength={2000}
            />
            {touched.description && errors.description && <p className="text-red-600 mt-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block font-roboto mb-1">Precio (ARS) *</label>
              <input
                type="number"
                min="0"
                inputMode="decimal"
                onChange={(e) => onChange("price", e.target.value)}
                onKeyDown={(e) => {
                if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
                 }}
                className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Ej: 250000"
              />
              {touched.price && errors.price && <p className="text-red-600 mt-1">{errors.price}</p>}
            </div>
           </div>
           
 <div>
  <label className="block font-roboto mb-1">Categoría *</label>

  {categories.length === 0 ? (
    <p className="text-red-600">
      No hay categorías configuradas en el front
    </p>
  ) : (
    <>
      <select
        value={data.categoryId}
        onChange={(e) => onChange("categoryId", e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, categoryId: true }))}
        className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
      >
        <option value="">Seleccioná una categoría</option>
        {categories.map((c) => (
          <option key={c.id} value={String(c.id)}>
            {c.name}
          </option>
        ))}
      </select>

      {touched.categoryId && errors.categoryId && (
        <p className="text-red-600 mt-1">{errors.categoryId}</p>
      )}

      {selectedCategory && (
        <p className="text-sm text-gray-600 mt-1">
          {hideStock
            ? "Esta categoría no requiere stock (Apps/Cursos)"
            : "Esta categoría requiere stock"}
        </p>
      )}
    </>
  )}
</div>

{!hideStock && (
  <div>
    <label className="block font-roboto mb-1">Stock *</label>
    <input
      inputMode="numeric"
      value={data.stock}
      onChange={(e) => onChange("stock", e.target.value)}
      onBlur={() => setTouched((t) => ({ ...t, stock: true }))}
      className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
      placeholder="Ej: 1"
    />
    {touched.stock && errors.stock && (
      <p className="text-red-600 mt-1">{errors.stock}</p>
    )}
  </div>
)}

          <div>
            <label className="block font-roboto mb-1">Imagen (URL)</label>
            <input
              type="url"
              value={data.image}
              onChange={(e) => onChange("image", e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, image: true }))}
              className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="https://tusitio.com/imagen.jpg"
            />
            {touched.image && errors.image && <p className="text-red-600 mt-1">{errors.image}</p>}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                setData({ name: "", description: "", price: "", stock: "1", image: "", categoryId: "", })
              }
              className="px-4 py-2 rounded-xl font-poppins border text-custom-ultralight bg-red-500 hover:bg-red-600 transition cursor-pointer"
              disabled={loading}
            >
              Limpiar
            </button>
            <button
              type="submit"
              disabled={!isValid || loading}
              className="px-5 py-2 rounded-xl font-poppins bg-green-600 text-custom-ultralight hover:bg-green-700 transition cursor-pointer"
            >
              {loading ? "Publicando..." : "Publicar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function toNumber(v: string): number | null {
  const n = Number((v || "").replace(",", ".").trim());
  return Number.isFinite(n) ? n : null;
}

function toInt(v: string): number | null {
  const n = Number((v || "").trim());
  return Number.isInteger(n) ? n : null;
}
async function safeMsg(res: Response) {
  try {
    const j = await res.json();
    return j?.message || j?.error || "";
  } catch {
    return "";
  }
}
