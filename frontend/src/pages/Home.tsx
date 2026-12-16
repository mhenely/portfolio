import { usePageTitle } from "../hooks/usePageTitle";
import Hero from "../components/sections/Hero";
import Trace from "../components/sections/Trace";
import Work from "../components/sections/Work";
import Background from "../components/sections/Background";

export default function Home() {
  usePageTitle();

  return (
    <>
      <Hero />
      <Trace />
      <Work />
      <Background />
    </>
  );
}
