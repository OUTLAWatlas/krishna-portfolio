import { Hero } from "@/components/Hero";
import { Systems } from "@/components/Systems";
import { Research } from "@/components/Research";
import { Credentials } from "@/components/Credentials";
import { Contact } from "@/components/Contact";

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
