import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const benefits = [
  "Design preview before production",
  "5–7 business day processing",
  "Island-wide delivery in Sri Lanka",
  "Payment only after design approval",
];

const CustomOrders = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    productType: "",
    text: "",
    occasion: "",
    colorPreference: "",
    additionalNotes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.productType || !formData.text) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Order request submitted! We'll contact you soon via email or WhatsApp.");
    setFormData({ name: "", email: "", phone: "", productType: "", text: "", occasion: "", colorPreference: "", additionalNotes: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 bg-navy-muted/40 dot-pattern">
        <div className="container mx-auto max-w-3xl text-center animate-fade-in">
          <p className="section-label mb-4">Bespoke</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-navy mb-4 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.03em" }}
          >
            Custom Orders
          </h1>
          <p
            className="text-base text-foreground/50 font-light"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Let's create something special together. Fill out the form and we'll bring your vision to life.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid lg:grid-cols-3 gap-12">

            {/* Left: Benefits */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-6">
                <div>
                  <h2
                    className="text-2xl font-bold text-navy mb-2 tracking-tight"
                    style={{ fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}
                  >
                    Why Custom?
                  </h2>
                  <p
                    className="text-sm text-foreground/50 font-light leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                  >
                    Every piece is made uniquely for you — from the words you choose to the style we craft.
                  </p>
                </div>

                <div className="space-y-3">
                  {benefits.map((b) => (
                    <div key={b} className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 text-navy/50 shrink-0 mt-0.5" />
                      <span
                        className="text-sm text-foreground/60 font-light"
                        style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                      >
                        {b}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-l-2 border-l-navy/20 pl-4 mt-6">
                  <p
                    className="text-sm text-navy/60 italic"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    "We'll send you a preview to ensure it's perfect before we begin production."
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-2">
              <form
                onSubmit={handleSubmit}
                className="space-y-8 bg-white border border-silver/60 p-8 shadow-soft animate-fade-in"
              >
                {/* Contact Info */}
                <div className="space-y-5">
                  <h2
                    className="text-xl font-bold text-navy tracking-tight pb-3 border-b border-silver/40"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Your Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="name"
                        className="text-xs font-semibold tracking-wide text-navy/60 uppercase"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        required
                        className="border-silver/70 focus:border-navy rounded-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="text-xs font-semibold tracking-wide text-navy/60 uppercase"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                        className="border-silver/70 focus:border-navy rounded-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="phone"
                      className="text-xs font-semibold tracking-wide text-navy/60 uppercase"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      WhatsApp Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+94 76 733 2238"
                      className="border-silver/70 focus:border-navy rounded-none"
                    />
                  </div>
                </div>

                {/* Order Details */}
                <div className="space-y-5">
                  <h2
                    className="text-xl font-bold text-navy tracking-tight pb-3 border-b border-silver/40"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Order Details
                  </h2>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="productType"
                      className="text-xs font-semibold tracking-wide text-navy/60 uppercase"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Product Type *
                    </Label>
                    <Select
                      value={formData.productType}
                      onValueChange={(value) => setFormData({ ...formData, productType: value })}
                    >
                      <SelectTrigger className="border-silver/70 rounded-none">
                        <SelectValue placeholder="Select a product" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="framed-quote">Framed Quote</SelectItem>
                        <SelectItem value="tote-bag">Tote Bag</SelectItem>
                        <SelectItem value="bookmark">Bookmark</SelectItem>
                        <SelectItem value="custom-lettering">Custom Lettering</SelectItem>
                        <SelectItem value="other">Other (specify in notes)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="text"
                      className="text-xs font-semibold tracking-wide text-navy/60 uppercase"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Your Quote / Text *
                    </Label>
                    <Textarea
                      id="text"
                      value={formData.text}
                      onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                      placeholder="Enter the quote, message, or text you'd like..."
                      rows={4}
                      required
                      className="border-silver/70 focus:border-navy rounded-none resize-none"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="occasion"
                        className="text-xs font-semibold tracking-wide text-navy/60 uppercase"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Occasion
                      </Label>
                      <Input
                        id="occasion"
                        value={formData.occasion}
                        onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                        placeholder="e.g., Birthday, Anniversary"
                        className="border-silver/70 focus:border-navy rounded-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="colorPreference"
                        className="text-xs font-semibold tracking-wide text-navy/60 uppercase"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Colour Preference
                      </Label>
                      <Input
                        id="colorPreference"
                        value={formData.colorPreference}
                        onChange={(e) => setFormData({ ...formData, colorPreference: e.target.value })}
                        placeholder="e.g., Black ink, gold accents"
                        className="border-silver/70 focus:border-navy rounded-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="additionalNotes"
                      className="text-xs font-semibold tracking-wide text-navy/60 uppercase"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Additional Notes
                    </Label>
                    <Textarea
                      id="additionalNotes"
                      value={formData.additionalNotes}
                      onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                      placeholder="Style preferences, reference images description, or any other details..."
                      rows={4}
                      className="border-silver/70 focus:border-navy rounded-none resize-none"
                    />
                  </div>

                  {/* File Upload */}
                  <div className="space-y-1.5">
                    <Label
                      className="text-xs font-semibold tracking-wide text-navy/60 uppercase"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Reference Images (Optional)
                    </Label>
                    <div className="border-2 border-dashed border-silver hover:border-navy/40 transition-colors cursor-pointer p-8 text-center">
                      <Upload className="h-8 w-8 text-navy/25 mx-auto mb-3" />
                      <p
                        className="text-sm text-foreground/50 mb-1 font-light"
                        style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                      >
                        Drag and drop files here, or click to browse
                      </p>
                      <p
                        className="text-xs text-foreground/35"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Max 5MB
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-navy w-full py-4 bg-navy text-white text-sm font-semibold tracking-wide hover:bg-navy-light transition-all duration-300 shadow-navy"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Submit Request
                </button>
                <p
                  className="text-xs text-center text-foreground/40 font-light"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  We'll be in touch within 24 hours via email or WhatsApp.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CustomOrders;
