import { Hero } from "@/components/Hero";
import { Systems } from "@/components/Systems";
import { Research } from "@/components/Research";
import { Credentials } from "@/components/Credentials";
import { Contact } from "@/components/Contact";

// Statically generated; GitHub telemetry is refreshed at most once an hour.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Hero />
      <Systems />
      <Research />
      <Credentials />
      <Contact />
    </>
  );
}
