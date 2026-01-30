import HeroMessage from "@/components/HeroMessage";
import PhotoGallery from "@/components/PhotoGallery";
import ValentineQuestion from "@/components/ValentineQuestion";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Section 1: Hero with romantic message */}
      <HeroMessage />

      {/* Section 2: Photo gallery */}
      <PhotoGallery />

      {/* Section 3 & 4: The big question + celebration */}
      <ValentineQuestion />
    </main>
  );
}
