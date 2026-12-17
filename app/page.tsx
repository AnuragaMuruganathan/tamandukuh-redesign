import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Sessions from "@/components/Sessions";
import Spice from "@/components/Spice";
import Farm from "@/components/Farm";
import Catalogue from "@/components/Catalogue";
import Menu from "@/components/Menu";
import Guests from "@/components/Guests";
import Faq from "@/components/Faq";
import Book from "@/components/Book";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="main">
        <Hero />
        <Sessions />
        <Spice />
        <Menu />
        <Farm />
        <Catalogue />
        <Guests />
        <Faq />
        <Book />
      </main>
      <Footer />
    </>
  );
}
