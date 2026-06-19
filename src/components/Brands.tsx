import Image from "next/image";

type Brand = {
  name: string;
  logo: string;
};

const brands: Brand[] = [
  { name: "ABB", logo: "/brands/abb.png" },
  { name: "CHINT", logo: "/brands/chint.png" },
  { name: "Schneider", logo: "/brands/schneider.png" },
  { name: "Macroled", logo: "/brands/macroled.png" },
  { name: "Cámbre", logo: "/brands/cambre.png" },
  { name: "Fonseca", logo: "/brands/fonseca.png" },
  { name: "Steck", logo: "/brands/steck.png" },
  { name: "Lamy", logo: "/brands/lamy.png" },
  { name: "Commax", logo: "/brands/commax.png" },
  { name: "Elibet", logo: "/brands/elibet.png" },
  { name: "Conextube", logo: "/brands/conextube.png" },
  { name: "Cedam", logo: "/brands/cedam.png" },
  { name: "King", logo: "/brands/king.png" },
  { name: "Delga", logo: "/brands/delga.png" },
  { name: "5M", logo: "/brands/5m.png" },
  { name: "HellermanTyton", logo: "/brands/hellermanntyton.png" },
  { name: "Microcontrol", logo: "/brands/microcontrol.png" },
  { name: "Richi", logo: "/brands/richi.png" },
  { name: "AG Metalúrgica", logo: "/brands/agmetalurgica.png" },
  { name: "Genrod", logo: "/brands/genrod.png" },
  { name: "Forli", logo: "/brands/forli.png" },
  { name: "MN Norm", logo: "/brands/mnnorm.png" },
  { name: "Daisa", logo: "/brands/daisa.png" },
  { name: "LCT", logo: "/brands/lct.png" },
];

export default function Brands() {
  return (
    <section id="marcas" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary">Nuestras Marcas</h2>
          <p className="text-muted mt-3 max-w-2xl mx-auto">
            Trabajamos con las mejores marcas del mercado para garantizar calidad en cada producto
          </p>
        </div>
      </div>

      <div className="relative w-full">
        <div className="flex gap-16 marquee-right-to-left">
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className={`flex-shrink-0 w-[150px] h-20 relative flex items-center justify-center`}
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                fill
                className={`object-contain ${brand.name === "Lamy" || brand.name === "Richi" ? "scale-125" : ""}`}
                sizes="150px"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .marquee-right-to-left {
          animation: scroll 40s linear infinite;
          width: max-content;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
