import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Products from "@/components/Products";
import Team from "@/components/Team";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Brands />
        <Products />
        <About />
        <Team />
      </main>
      <Footer />
    </>
  );
}
