import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CurrentProjects from "@/components/CurrentProjects";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Projects — Zoomlink Trading Limited",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Current Operations"
          title="Our"
          titleAccent="Projects"
          subtitle="Seven core operational initiatives driving growth across Jeddah, Makkah, and Madinah."
          imageUrl="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=75"
          imageAlt="Distribution warehouse and logistics facility"
          breadcrumbs={[{ label: "Projects", href: "/projects" }]}
        />
        <CurrentProjects />
      </main>
      <Footer />
    </>
  );
}
