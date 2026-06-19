"use client";

import { useState } from "react";

export default function Team() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Consulta desde Electricidad Jet");
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nEmail: ${form.email}\nMensaje: ${form.message}`
    );
    window.location.href = `mailto:ventas@electricidadjet.com.ar?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary">Conecta con nosotros</h2>
          <p className="text-muted mt-3 max-w-2xl">
            Estamos listos para asesorarte. Contactanos directamente por WhatsApp o dejános un mensaje
          </p>
        </div>

        <div className="flex gap-4 items-stretch">
          <div className="shrink-0 w-64">
            <div className="bg-card rounded-xl p-4 border-2 border-[#0F172B] text-center hover:border-primary/50 hover:shadow-md transition-all h-full flex flex-col justify-center">
              <div className="w-14 h-14 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xl font-bold mx-auto mb-2">
                SS
              </div>
              <h3 className="font-bold text-secondary text-base">Sergio Silva</h3>
              <p className="text-xs text-muted mb-2">Jefe de Ventas</p>
              <p className="text-sm text-muted mb-3">3417121226</p>
              <a
                href="https://wa.me/543417121226"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white w-full py-2.5 rounded-lg font-semibold text-xs transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="bg-[#0F172B] rounded-xl p-4 border border-[#0F172B] h-full">
              <h3 className="font-bold text-primary text-base mb-3">Dejanos tu mensaje</h3>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-sm text-secondary placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Tu email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-sm text-secondary placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Tu mensaje"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-sm text-secondary placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 rounded-lg text-sm transition-colors"
              >
                Enviar mensaje →
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
