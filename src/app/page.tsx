import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Walkthrough from "@/components/Walkthrough";
import Facts from "@/components/Facts";
import FloorPlan from "@/components/FloorPlan";
import Location from "@/components/Location";
import Purchase from "@/components/Purchase";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="tartalom">
        <Hero />
        <Walkthrough />
        <Facts />
        <FloorPlan />
        <Location />
        <Purchase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
