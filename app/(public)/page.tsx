import Hero from "@/components/ui/Heros";
import { getMetadataTitle } from "@/shared/utils/metadata";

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
