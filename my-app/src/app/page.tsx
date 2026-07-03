import Image from "next/image";
import Hero from "@/components/Hero";
import Reviews from "@/components/Review";
import Learn from "@/components/Learn";

import Values from "@/components/Values";

export default function Home() {
  return (
<div>

    <Hero/>
  <Reviews/>
  <Learn/>
  <Values/>
  
</div>
  );
}
