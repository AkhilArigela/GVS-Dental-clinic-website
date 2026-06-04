import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Team from "@/components/Team";
import Treatments from "@/components/Treatments";
import Testimonials from "@/components/Testimonials";
import Education from "@/components/Education";
import Location from "@/components/Location";
import FAQ from "@/components/FAQ";
import Scheduler from "@/components/Scheduler";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Team />
        <Treatments />
        <Testimonials />
        <Education />
        <Location />
        <FAQ />
        <Scheduler />
      </main>
      
      {/* Simple Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-sm">&copy; {new Date().getFullYear()} GVS Dental Clinic, Kukatpally. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
