import Hero from "@/components/Hero";
import Meet from "@/components/Meet";
import Project from "@/components/Project";
import AlsoBuilt from "@/components/AlsoBuilt";
import Toolkit from "@/components/Toolkit";
import Proof from "@/components/Proof";
import Epilogue from "@/components/Epilogue";
import Turn from "@/components/Turn";
import { ram } from "@/data/ram";

export default function Home() {
  const t = ram.turns;
  return (
    <>
      <Hero />
      <Meet />
      <Turn>{t.toProject}</Turn>
      <Project />
      <Turn>{t.toAlso}</Turn>
      <AlsoBuilt />
      <Turn>{t.toToolkit}</Turn>
      <Toolkit />
      <Turn>{t.toProof}</Turn>
      <Proof />
      <Turn>{t.toEnd}</Turn>
      <Epilogue />
    </>
  );
}
