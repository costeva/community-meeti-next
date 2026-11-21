import Hero from "@/components/ui/Heros";
import { getMetadataTitle } from "@/src/shared/utils/metadata";

export const metadata = {
  title: getMetadataTitle("Inicio")
}

export default function Home() {
  return (
    <>
     <Hero />
    </>
  );
}
