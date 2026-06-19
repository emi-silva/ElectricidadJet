"use client";

import { useState } from "react";
import Link from "next/link";

const products = [
  {
    name: "LÁMPARA LED 12W E27 LUZ CÁLIDA MACROLED",
    category: "Lámparas LED",
    image: "/product-default.jpg",
    description: "Lámpara LED de 12W con base E27 y luz cálida (3000K). Ideal para hogar, ofrece ahorro de energía y larga vida útil.",
  },
  {
    name: "LÁMPARA LED 15W E27 LUZ FRÍA MACROLED",
    category: "Lámparas LED",
    image: "/product-default.jpg",
    description: "Lámpara LED de 15W con base E27 y luz fría (6000K). Perfecta para cocinas, garajes y comercios. Alto flujo lumínico.",
  },
  {
    name: "LÁMPARA LED 9W E27 LUZ CÁLIDA MACROLED",
    category: "Lámparas LED",
    image: "/product-default.jpg",
    description: "Lámpara LED de 9W con base E27 y luz cálida (3000K). Ideal para veladores, lámparas de mesa y ambientes acogedores.",
  },
  {
    name: "LÁMPARA LED 20W E40 LUZ FRÍA MACROLED",
    category: "Lámparas LED",
    image: "/product-default.jpg",
    description: "Lámpara LED de 20W con base E40 y luz fría (6000K). Perfecta para galpones, patios y espacios amplios que requieren gran iluminación.",
  },
  {
    name: "APLIQUES LED 18W A 30W",
    category: "Apliques LED",
    image: "/aplique-24w.jpg",
    description: "Aplique LED 18W-30W regulable. Luz: 3000K (cálida). Flujo: 1800-3200lm. IP20. AC 220V. Ideal para living, comedor y dormitorios.",
  },
  {
    name: "APLIQUES LED 18W A 30W",
    category: "Apliques LED",
    image: "/aplique-24w.jpg",
    description: "Aplique LED 18W-30W regulable. Luz: 6000K (fría). Flujo: 1900-3400lm. IP20. AC 220V. Recomendado para cocinas, oficinas y locales.",
  },
  {
    name: "APLIQUES LED EMBUTIR 18W A 30W",
    category: "Apliques LED",
    image: "/aplique-embutir.jpg",
    description: "Aplique LED embutir 18W-30W regulable. Luz: 3000K (cálida). Flujo: 1800-3200lm. IP20. AC 220V. Ideal para techos y pasillos.",
  },
  {
    name: "APLIQUES LED EMBUTIR 18W A 30W",
    category: "Apliques LED",
    image: "/aplique-embutir.jpg",
    description: "Aplique LED embutir 18W-30W regulable. Luz: 6000K (fría). Flujo: 1900-3400lm. IP20. AC 220V. Perfecto para oficinas y comercios.",
  },
];

export default function Products() {
  const [search, setSearch] = useState("");

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="productos" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 flex-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary shrink-0">Productos</h2>
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Buscá productos, marcas o categorías..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-6 py-3.5 rounded-2xl border border-primary bg-white text-sm text-secondary placeholder-gray-400 shadow-xl shadow-primary/10 ring-2 ring-primary/20 transition-all duration-300"
              />
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
          <Link
            href="/#contacto"
            className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2.5 rounded-full transition-colors text-center shrink-0 text-sm"
          >
            Consultar todos
          </Link>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-muted py-12">No se encontraron productos con ese nombre.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map((product) => (
              <div
                key={product.name}
                className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all group"
              >
                <div className="aspect-square bg-secondary relative overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />
                  <span className="absolute top-3 left-3 bg-primary/90 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-secondary text-xs leading-snug mb-2">
                    {product.name}
                  </h3>
                  <p className="text-muted text-[11px] leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
