import { Hero } from "@/components/Hero";
import { Systems } from "@/components/Systems";
import { Telemetry } from "@/components/Telemetry";
import { Research } from "@/components/Research";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

// Statically generated; GitHub telemetry is refreshed at most once an hour.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Hero />
      <Systems />
      <Telemetry />
      <Research />
      <About />
      <Contact />
    </>
  );
}
