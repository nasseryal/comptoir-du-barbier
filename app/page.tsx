import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import TeamPreview from "@/components/home/TeamPreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import ReviewsSection from "@/components/home/ReviewsSection";
import BookingTeaser from "@/components/home/BookingTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <TeamPreview />
      <GalleryPreview />
      <ReviewsSection />
      <BookingTeaser />
    </>
  );
}
