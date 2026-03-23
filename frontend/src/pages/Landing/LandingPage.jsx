import logo from "../../assets/AIConvik.logo.png";
import HeroSection from "./HeroSection";
import Navbar from "./Navbar";

export default function LandingPage() {
  return (
    <>
      <section className="m-4">
        <Navbar />
        <HeroSection/>
      </section>
    </>
  );
}
