import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="text-primary">Electricidad Jet</span>
            <br />
            Materiales electricos para el Hogar,
            <br />
            la Industria y la Construccion
          </h1>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl">
            Ofrecemos soluciones en materiales eléctricos, tableros, iluminación,
            conductores y energía renovable. Atención personalizada y stock permanente.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#productos"
              className="bg-primary hover:bg-primary-dark text-secondary font-bold px-8 py-3 rounded-full transition-colors"
            >
              Ver Productos
            </a>
            <Link
              href="/#contacto"
              className="border-2 border-white/30 hover:border-white text-white font-semibold px-8 py-3 rounded-full transition-colors"
            >
              Consultar
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
