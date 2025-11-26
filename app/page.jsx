"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    "donation_amount": "",
    "donation_frequency": "",
    "dedication": "",
    "name": "",
    "email": "",
    "phone": "",
    "message": "",
    "volunteer_name": "",
    "volunteer_email": "",
    "volunteer_availability": "",
    "volunteer_skills": ""
});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({
    "donation_amount": "",
    "donation_frequency": "",
    "dedication": "",
    "name": "",
    "email": "",
    "phone": "",
    "message": "",
    "volunteer_name": "",
    "volunteer_email": "",
    "volunteer_availability": "",
    "volunteer_skills": ""
});
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">

      <nav className="fixed top-0 w-full backdrop-blur-xl z-50 border-b py-4" style={{ borderColor: "#334155", background: "#0f172add" }}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">OceanImpact Hub</h1>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features">Features</a>
            <a href="#testimonials">Reviews</a>
            <a href="#contact">Contact</a>
            <button className="rounded-xl px-6 py-2 font-semibold" style={{ background: "#6366f1" }}>Get Started</button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Protect Our Oceans, Preserve Our Future.</h1>
            <p className="text-xl md:text-3xl opacity-90 mb-10">Join OceanImpact Hub in advancing ocean conservation through innovation, education, and collaboration.</p>
            <div className="flex gap-4 justify-center">
              <button className="rounded-xl px-12 py-6 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>Get Involved</button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold glass-effect" style={{ borderColor: "#334155" }}>Donate Today</button>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">🌊</div><h3 className="text-2xl font-bold mb-3">Mission-Driven Conservation</h3><p className="opacity-80">We focus on actionable solutions to combat ocean pollution, protect marine life, and mitigate climate change.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">📢</div><h3 className="text-2xl font-bold mb-3">Community Advocacy</h3><p className="opacity-80">Empowering individuals and communities to advocate for sustainable ocean policies and practices.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">📖</div><h3 className="text-2xl font-bold mb-3">Educational Outreach</h3><p className="opacity-80">Providing accessible resources and workshops that inspire the next generation of ocean stewards.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">🔬</div><h3 className="text-2xl font-bold mb-3">Science & Innovation</h3><p className="opacity-80">Partnering with researchers and innovators to pioneer scientific advancements for ocean health.</p></div>
          </div>
        </section>

        <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Reviews</h2>
          <p className="text-xl text-center opacity-80 mb-12">What people say</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"Working with OceanImpact Hub has been inspiring. Their dedication to ocean health is unparalleled, and their emphasis on collaboration drives real progress."</p><div><div className="font-bold">Emily Hart</div><div className="opacity-70">Marine Biologist</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"I’ve had the privilege of volunteering at several OceanImpact Hub projects. It’s amazing to see how much impact collective efforts can have on our oceans."</p><div><div className="font-bold">James Rodriguez</div><div className="opacity-70">Community Volunteer</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"OceanImpact Hub’s educational resources helped me better understand the challenges facing our oceans and inspired me to take action."</p><div><div className="font-bold">Sophia Lee</div><div className="opacity-70">Environmental Advocate</div></div></div>
          </div>
        </section>

        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Get In Touch</h2>
          <div className="glass-effect rounded-2xl p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div><label className="block mb-2 font-semibold">Donation Amount</label><input type="text" name="donation_amount" required value={formData.donation_amount} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
<div><label className="block mb-2 font-semibold">Donation Frequency</label><input type="text" name="donation_frequency" required value={formData.donation_frequency} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
<div><label className="block mb-2 font-semibold">Dedication (Optional)</label><input type="text" name="dedication"  value={formData.dedication} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="In honor of someone" /></div>
<div><label className="block mb-2 font-semibold">Full Name</label><input type="text" name="name" required value={formData.name} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="John Doe" /></div>
<div><label className="block mb-2 font-semibold">Email</label><input type="email" name="email" required value={formData.email} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="email@example.com" /></div>
<div><label className="block mb-2 font-semibold">Phone Number</label><input type="tel" name="phone"  value={formData.phone} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="123-456-7890" /></div>
<div><label className="block mb-2 font-semibold">Additional Message</label><textarea name="message"  value={formData.message} onChange={handleFormChange} rows="5" className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Your message..."></textarea></div>
<div><label className="block mb-2 font-semibold">Full Name</label><input type="text" name="volunteer_name" required value={formData.volunteer_name} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="John Doe" /></div>
<div><label className="block mb-2 font-semibold">Email</label><input type="email" name="volunteer_email" required value={formData.volunteer_email} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="email@example.com" /></div>
<div><label className="block mb-2 font-semibold">Availability</label><textarea name="volunteer_availability" required value={formData.volunteer_availability} onChange={handleFormChange} rows="5" className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Your availability..."></textarea></div>
<div><label className="block mb-2 font-semibold">Relevant Skills</label><textarea name="volunteer_skills"  value={formData.volunteer_skills} onChange={handleFormChange} rows="5" className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="List your skills..."></textarea></div>
              {submitStatus === "success" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#10b981", color: "white" }}>✓ Submitted!</div>}
              {submitStatus === "error" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#ef4444", color: "white" }}>✗ Error!</div>}
              <button type="submit" disabled={isSubmitting} className="w-full rounded-xl px-8 py-5 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>
                {isSubmitting ? "⏳ Submitting..." : "🚀 Submit"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{ borderColor: "#334155" }}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="opacity-60">© 2024 OceanImpact Hub • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}
