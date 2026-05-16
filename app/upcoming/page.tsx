import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import UpcomingProjects from "@/components/UpcomingProjects";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Upcoming Projects — Zoomlink Trading Limited",
};

export default function UpcomingPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Growth Pipeline"
          title="Upcoming"
          titleAccent="Projects"
          subtitle="Strategic initiatives that will define the next phase of Zoomlink's expansion across the Kingdom and beyond."
          imageUrl="https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=1600&q=75"
          imageAlt="Water manufacturing and production facility"
          breadcrumbs={[{ label: "Upcoming", href: "/upcoming" }]}
        />
        <UpcomingProjects />
      </main>
      <Footer />
    </>
  );
}
