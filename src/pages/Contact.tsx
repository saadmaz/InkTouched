import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, Instagram, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const contactCards = [
  {
    href: "mailto:hello@inktouched.com",
    icon: Mail,
    title: "Email Us",
    sub: "For general inquiries and custom orders",
    value: "hello@inktouched.com",
    external: false,
  },
  {
    href: "https://wa.me/94767332238",
    icon: Phone,
    title: "WhatsApp",
    sub: "Quick questions and instant quotes",
    value: "+94 76 733 2238",
    external: true,
  },
  {
    href: "https://instagram.com/inktouched_",
    icon: Instagram,
    title: "Instagram",
    sub: "Follow us for daily inspiration",
    value: "@inktouched_",
    external: true,
  },
  {
    href: null,
    icon: MapPin,
    title: "Location",
    sub: "Based in Colombo, Sri Lanka",
    value: "Island-wide delivery available",
    external: false,
  },
];

const faqs = [
  {
    q: "How do I place a custom order?",
    a: "Simply fill out our custom order form, or reach out via WhatsApp or email with your requirements. We'll guide you through the process and create a preview before finalising.",
  },
  {
    q: "What's the typical processing time?",
    a: "Standard orders take 5–7 business days to complete. Rush orders may be available for an additional fee. Delivery within Colombo takes 2–3 days.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently we offer island-wide delivery within Sri Lanka. For international orders, please contact us directly to discuss shipping options.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept bank transfers and mobile payment apps. Payment is required upon design approval before we proceed with production.",
  },
  {
    q: "Can I return or exchange an item?",
    a: "Since all items are custom-made to order, we don't accept returns unless there's a defect or error on our part. We always share a preview before finalising.",
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 text-center">
        <div className="container mx-auto max-w-2xl animate-fade-in">
          <p className="section-label mb-4">Contact</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-navy mb-4 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
          >
            Get in Touch
          </h1>
          <p
            className="text-base text-foreground/50 font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            We'd love to hear from you. Reach out with questions, custom requests, or just to say hello.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid sm:grid-cols-2 gap-4">
            {contactCards.map((card, i) => {
              const inner = (
                <div
                  className={`group flex items-start gap-5 p-7 border border-silver/60 bg-white shadow-soft hover:shadow-hover hover:-translate-y-0.5 transition-all duration-400 animate-fade-in ${card.href ? "cursor-pointer" : ""}`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="w-11 h-11 border border-navy/20 flex items-center justify-center shrink-0 group-hover:bg-navy group-hover:border-navy transition-all duration-300">
                    <card.icon className="h-5 w-5 text-navy/60 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-bold text-navy mb-1 tracking-tight"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="text-xs text-foreground/50 mb-1.5 font-light"
                      style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                    >
                      {card.sub}
                    </p>
                    <p
                      className="text-sm font-medium text-navy/70"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {card.value}
                    </p>
                  </div>
                </div>
              );

              return card.href ? (
                <a
                  key={card.title}
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                >
                  {inner}
                </a>
              ) : (
                <div key={card.title}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-navy-muted/40">
        <div className="container mx-auto max-w-3xl">
          <p className="section-label mb-3 text-center">FAQ</p>
          <h2
            className="text-3xl font-bold text-navy mb-10 text-center tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white border border-silver/60 p-6 shadow-soft animate-fade-in"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <h3
                  className="text-base font-bold text-navy mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {faq.q}
                </h3>
                <p
                  className="text-sm text-foreground/55 leading-relaxed font-light"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                >
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl font-bold text-navy mb-4 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
          >
            Ready to Start Your Order?
          </h2>
          <p
            className="text-sm text-foreground/50 mb-8 font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Let's create something beautiful together.
          </p>
          <Link
            to="/custom-orders"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white text-sm font-medium tracking-wide hover:bg-navy-light transition-all duration-300 shadow-navy"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Place Custom Order
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
