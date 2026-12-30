import Reveal from "@/components/Reveal";
import { sendInquiry } from "./actions";
import { company, about, mission, vision, services, reasons, process } from "@/lib/data";

const icons = ["🛡", "⚔", "⌘", "⚙", "✎", "✦", "▶", "◎", "⬢", "♜"];

const messages: Record<string, string> = {
  "1": "✔ Message sent. We will contact you soon.",
  invalid: "Please check your name, email and message (at least 10 characters).",
  error: "Message was not sent. Please try again later.",
};

function Title({ tag, text }: { tag: string; text: string }) {
  return (
    <div className="text-center">
      <p className="tag">{tag}</p>
      <h2>{text}</h2>
    </div>
  );
}

export default async function Home({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  const { sent } = await searchParams;

  return (
    <>
      <section className="wrap hero grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="badge"><span className="dot" /> We
            <span className="words"><span><b>Secure</b><b>Build</b><b>Design</b><b>Secure</b></span></span>
            your digital world
          </div>
          <p className="tag">{company.tagline}</p>
          <h1 className="text-4xl md:text-6xl leading-tight">Building Digital Futures. Securing Your World.</h1>
          <p className="muted my-6">We combine advanced cybersecurity, innovative software development, and creative digital solutions to help businesses grow in the modern digital world.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#services" className="btn">Explore Our Services</a>
            <a href="#contact" className="btn ghost">Contact Our Team</a>
          </div>
        </div>

        <div aria-hidden="true">
          <div className="radar">
            <div className="sweep" />
            <span className="blip b1" />
            <span className="blip b2" />
            <span className="blip b3" />
          </div>
          <div className="status">
            <span>◉ Scanning network...</span>
            <span>⚠ Threat detected</span>
            <span>✔ Threat blocked</span>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>
          {[...services, ...services].map(([t], i) => <span key={i}>✦ {t}</span>)}
        </div>
      </div>

      <section id="about" className="wrap py-20">
        <Title tag="About Us" text="Technology Meets Creativity" />
        <p className="muted text-center max-w-2xl mx-auto mb-10">{about}</p>
        <div className="grid md:grid-cols-2 gap-5">
          {[["Our Mission", mission], ["Our Vision", vision]].map(([t, d]) => (
            <Reveal key={t}>
              <div className="card glow h-full"><h3 className="text-2xl text-[#f5dda5] mb-2">{t}</h3><p className="muted">{d}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className="wrap py-20">
        <Title tag="What We Do" text="Our Services" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(([t, d], i) => (
            <Reveal key={t}>
              <article className="card h-full">
                <span className="icon">{icons[i % icons.length]}</span>
                <h3 className="text-xl text-[#f5dda5] my-3">{t}</h3>
                <details>
                  <summary>Learn More</summary>
                  <p className="muted mt-2">{d}</p>
                </details>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="why-us" className="wrap py-20">
        <Title tag="Our Strength" text="Why Choose Us" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map(([t, d]) => (
            <Reveal key={t}>
              <div className="card glow h-full text-center"><h3 className="text-lg text-[#f5dda5] mb-2">{t}</h3><p className="muted">{d}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="process" className="wrap py-20">
        <Title tag="Our Approach" text="How We Work" />
        <ol className="timeline">
          {process.map(([t, d], i) => (
            <li key={t}>
              <Reveal>
                <div className="card"><p className="tag">Step {i + 1}</p><h3 className="text-xl">{t}</h3><p className="muted">{d}</p></div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="wrap py-20">
        <Title tag="Contact Us" text="Let’s Build Something Amazing Together" />
        <div className="card glow max-w-3xl mx-auto">
          {sent && messages[sent] && <p role="status" className="mb-4 text-[#f5dda5]">{messages[sent]}</p>}
          <form action={sendInquiry} className="grid sm:grid-cols-2 gap-4">
            <input className="field" name="name" placeholder="Full Name *" required minLength={2} maxLength={100} />
            <input className="field" name="email" type="email" placeholder="Email Address *" required maxLength={200} />
            <input className="field" name="phone" type="tel" placeholder="Phone Number" maxLength={30} />
            <input className="field" name="company" placeholder="Company Name" maxLength={100} />
            <select className="field" name="service" aria-label="Select Service">
              <option value="">Select Service</option>
              {services.map(([t]) => <option key={t}>{t}</option>)}
            </select>
            <input className="field" name="budget" placeholder="Project Budget (optional)" maxLength={60} />
            <textarea className="field sm:col-span-2" name="message" rows={5} placeholder="Your Message *" required minLength={10} maxLength={3000} />
            <input name="website" className="hidden" tabIndex={-1} autoComplete="off" />
            <button className="btn sm:col-span-2">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
}