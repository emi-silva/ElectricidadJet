export default function About() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
              Líderes en venta de <span className="text-primary">Materiales Eléctricos</span>
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              <strong className="text-secondary">Electricidad Jet</strong> nace de la experiencia acumulada
              durante más de 4 años en el rubro de materiales eléctricos. Somos un equipo humano con
              fuerte convicción en servir a nuestros clientes con eficiencia y responsabilidad.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              Nuestra oferta es muy variada: cubrimos necesidades en domicilios, obras de construcción,
              industria, cooperativas eléctricas y materiales normalizados para redes de media y alta tensión.
            </p>
            <p className="text-muted leading-relaxed mb-6">
              Nos expandimos con un enfoque integral, ofreciendo soluciones para los sectores de
              petróleo, litio, gas y minería en todo el territorio nacional.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">+4</div>
                <div className="text-sm text-muted">Años de experiencia</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">+24</div>
                <div className="text-sm text-muted">Marcas líderes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">+500</div>
                <div className="text-sm text-muted">Productos disponibles</div>
              </div>
            </div>
          </div>

          <div className="bg-secondary rounded-2xl p-8 text-white">
            <h3 className="text-xl font-bold mb-4">⚡ Presupuesto rápido</h3>
            <p className="text-slate-300 mb-6">
              Decinos qué necesitás y te asesoramos con la mejor solución en materiales eléctricos.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <span className="text-primary">✔</span> Asesoramiento técnico
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✔</span> Respuesta rápida
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">✔</span> Stock real disponible
              </li>
            </ul>
            <a
              href="https://wa.me/543417121226"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-primary hover:bg-primary-dark text-secondary font-bold text-center py-3 rounded-xl transition-colors"
            >
              Solicitar presupuesto
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
