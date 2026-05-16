import { Link } from "react-router-dom";
import { ArrowRight, Database, ShieldCheck, Wifi } from "lucide-react";
import Button from "../components/Button.jsx";
import GlassCard from "../components/GlassCard.jsx";

const Home = () => (
  <div className="grid min-h-[calc(100vh-130px)] content-center gap-8 py-8">
    <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-mint">ESP32 IoT + React + Supabase</p>
        <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-6xl">
          Smart QR Product Scanner
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-white/68">
          Scan live QR codes using an ESP32-CAM IoT module or laptop webcam, instantly fetch product records from Supabase, and seamlessly manage inventory from a polished admin dashboard.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button as={Link} to="/scanner" className="sm:w-auto">
            Open Scanner <ArrowRight className="h-4 w-4" />
          </Button>
          <Button as={Link} to="/admin" variant="secondary" className="sm:w-auto">
            Manage Products
          </Button>
        </div>
      </div>

      <GlassCard className="animate-float">
        <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line bg-gradient-to-br from-white/[0.14] to-white/[0.04] p-6">
          <div className="grid h-full place-items-center rounded-lg border border-dashed border-mint/30">
            <div className="text-center">
              <div className="mx-auto mb-5 grid h-24 w-24 place-items-center rounded-lg bg-mint text-ink">
                <Wifi className="h-12 w-12" />
              </div>
              <p className="text-2xl font-black">Live Stream Ready</p>
              <p className="mt-2 text-sm text-white/55">Hardware IoT & Webcam QR lookup workflow</p>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>

    <section className="grid gap-4 md:grid-cols-3">
      {[
        { icon: Wifi, title: "IoT Stream Scanner", text: "Connect an ESP32-CAM or use your laptop webcam to scan QR codes instantly." },
        { icon: Database, title: "Supabase Backend", text: "Reliable product records securely stored and fetched via Supabase database." },
        { icon: ShieldCheck, title: "Production Ready", text: "Modern UI, robust error handling, responsive design, and hardware integration." },
      ].map((feature) => (
        <GlassCard key={feature.title}>
          <feature.icon className="mb-4 h-8 w-8 text-mint" />
          <h2 className="text-lg font-black">{feature.title}</h2>
          <p className="mt-2 text-sm leading-6 text-white/55">{feature.text}</p>
        </GlassCard>
      ))}
    </section>
  </div>
);

export default Home;
