import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Heart, Pen, Sparkles } from "lucide-react";
import aboutWorkspace from "@/assets/about-workspace.jpg";

const values = [
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every piece is handcrafted with care and attention to detail, ensuring quality you can feel.",
  },
  {
    icon: Pen,
    title: "Personalised Touch",
    description: "Your words, your style, your vision. We work closely with you to create something truly unique.",
  },
  {
    icon: Sparkles,
    title: "Timeless Quality",
    description: "Using premium materials and timeless techniques to create gifts that last a lifetime.",
  },
];

const steps = [
  { n: "01", title: "Share Your Vision", desc: "Tell us your quote, message, or idea." },
  { n: "02", title: "Design & Preview", desc: "We create a custom design for your approval." },
  { n: "03", title: "Handcraft", desc: "Each piece is carefully made by hand." },
  { n: "04", title: "Deliver", desc: "Your gift arrives, beautifully presented." },
];

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-16 px-4 text-center">
        <div className="container mx-auto max-w-3xl animate-fade-in">
          <p className="section-label mb-4">About Us</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-navy tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
          >
            Our Story
          </h1>
          <p
            className="text-lg text-navy/50 italic"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            We write for you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-14 items-center mb-20">
            <div className="animate-fade-in">
              <img
                src={aboutWorkspace}
                alt="Calligraphy workspace"
                className="w-full shadow-hover"
              />
            </div>
            <div className="space-y-6 animate-fade-in-up">
              <h2
                className="text-3xl font-bold text-navy tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
              >
                The Art of Personal Expression
              </h2>
              <p
                className="text-sm text-foreground/55 leading-relaxed font-light"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
              >
                InkTouched was born from a love of handwritten words and the belief that personalised gifts carry more meaning than anything you can buy off the shelf.
              </p>
              <p
                className="text-sm text-foreground/55 leading-relaxed font-light"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
              >
                Every piece we create is carefully crafted by hand, transforming your chosen words into beautiful artwork that speaks from the heart. Whether it's a meaningful quote, a special message, or a cherished memory, we bring your vision to life with ink and artistry.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="p-8 border border-silver/60 bg-white shadow-soft hover:shadow-medium hover:-translate-y-0.5 transition-all duration-400 animate-scale-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-11 h-11 border border-navy/20 flex items-center justify-center mb-5">
                  <v.icon className="h-5 w-5 text-navy/60" />
                </div>
                <h3
                  className="text-xl font-bold text-navy mb-3 tracking-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-sm text-foreground/50 leading-relaxed font-light"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                >
                  {v.description}
                </p>
              </div>
            ))}
          </div>

          {/* Process */}
          <div className="bg-navy-muted/50 p-10 md:p-14 animate-fade-in">
            <p className="section-label mb-3 text-center">Process</p>
            <h2
              className="text-3xl font-bold text-navy mb-10 text-center tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
            >
              Our Creative Journey
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
              {steps.map((s, i) => (
                <div key={s.n} className="text-center" style={{ animationDelay: `${i * 80}ms` }}>
                  <div
                    className="w-12 h-12 bg-navy text-white font-bold flex items-center justify-center mx-auto mb-4 text-sm"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {s.n}
                  </div>
                  <h4
                    className="font-semibold text-navy mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {s.title}
                  </h4>
                  <p
                    className="text-xs text-foreground/50 font-light leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                  >
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
