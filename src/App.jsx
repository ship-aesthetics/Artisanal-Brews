import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Plus,
  ShoppingBag,
  Leaf,
  FlaskConical,
  CupSoda,
  Share2,
  AtSign,
  Sparkles,
  Clock3,
  Mountain,
} from 'lucide-react';

const reveal = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const signatureFlavors = [
  {
    title: 'Velvet Caramel Macchiato',
    note: 'House-made salted caramel sauce and velvet foam.',
    price: '$6.50',
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Forest Mint Matcha',
    note: 'Ceremonial matcha with garden-fresh peppermint.',
    price: '$7.25',
    image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Smoked Oak Espresso',
    note: 'Double-shot aged in oak for a woody finish.',
    price: '$5.00',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Lavender Honey Latte',
    note: 'Soft floral notes, raw local honey, silky body.',
    price: '$6.90',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Citrus Cold Brew',
    note: 'Slow-steeped roast with orange peel aromatics.',
    price: '$6.10',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Maple Cloud Latte',
    note: 'Silky microfoam with dark maple and toasted spice.',
    price: '$6.75',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Hazelnut Noir',
    note: 'Deep roast espresso, hazelnut praline, velvet finish.',
    price: '$6.40',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Vanilla Bean Flat White',
    note: 'Creamy texture with warm vanilla and cocoa aroma.',
    price: '$6.20',
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=80',
  },
];

const ritualSteps = [
  { icon: Clock3, title: '6-Minute Bloom', text: 'Measured extraction for clarity and structure.' },
  { icon: FlaskConical, title: 'Precision Grind', text: 'Dialed burr settings for each micro-lot.' },
  { icon: Leaf, title: 'Farm Traceability', text: 'Small-holder farms, regenerative practices.' },
  { icon: Mountain, title: 'Altitude Roasts', text: 'Profiles shaped by origin and elevation.' },
];

function App() {
  const [scrolled, setScrolled] = useState(false);
  const flavorsSectionRef = useRef(null);
  const flavorsViewportRef = useRef(null);
  const flavorsTrackRef = useRef(null);
  const [horizontalDistance, setHorizontalDistance] = useState(0);

  const { scrollYProgress: flavorsProgress } = useScroll({
    target: flavorsSectionRef,
    // FIX 1: MUST be 'end end' so scroll completely finishes before unpinning
    offset: ['start start', 'end end'],
  });
  
  // FIX 2: Bind directly to the transform. No useSpring. 
  // Spring causes lag which makes horizontal and vertical bleed into each other.
  const horizontalX = useTransform(flavorsProgress, [0, 1], [0, -horizontalDistance]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const measureHorizontalDistance = () => {
      if (!flavorsViewportRef.current || !flavorsTrackRef.current) return;
      const viewportWidth = flavorsViewportRef.current.clientWidth;
      const trackWidth = flavorsTrackRef.current.scrollWidth;
      const nextDistance = Math.max(trackWidth - viewportWidth, 0);
      setHorizontalDistance(nextDistance);
    };

    setTimeout(measureHorizontalDistance, 100);
    window.addEventListener('resize', measureHorizontalDistance);
    return () => window.removeEventListener('resize', measureHorizontalDistance);
  }, []);

  return (
    <div className="min-h-screen bg-[#efede7] text-[#1d241c]">
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#efede7]/90 backdrop-blur-lg border-b border-[#1f33251a]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-5 flex items-center justify-between">
          <p className="text-[18px] tracking-tight">Artisanal Brews</p>
          <div className="hidden md:flex items-center gap-8 text-[13px] text-[#2f3a30cc]">
            <a href="#flavors" className="underline underline-offset-8 text-[#193422]">Flavors</a>
            <a href="#about">About</a>
            <a href="#rituals">Rituals</a>
            <a href="#journal">Journal</a>
            <a href="#contact">Contact</a>
          </div>
          <button className="bg-[#173c26] text-white px-5 py-2 rounded-full text-[12px]">Order Now</button>
        </div>
      </nav>

      <section className="pt-32 pb-20 md:pb-24 max-w-[1200px] mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-center relative overflow-hidden">
        <motion.div
          className="absolute left-5 top-[55%] -translate-y-1/2 text-[26vw] md:text-[16vw] font-semibold text-[#9eaa9e1a] leading-none pointer-events-none"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8 }}
        >
          COFFEE
        </motion.div>

        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="relative z-10 max-w-[430px]">
          <motion.div
            animate={{ y: [0, -8, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-8 -left-3 h-8 w-8 rounded-full bg-[#adc89052]"
          />
          <p className="text-[26px] leading-[1.15] mb-6">Pure Craft in<br />Every Sip.</p>
          <p className="text-[14px] text-[#2f3a30c4] leading-7 mb-8">
            Experience the ritual of artisanal brewing. Signature matcha, caramel, and seasonal house profiles crafted from ethically sourced beans and botanicals.
          </p>
          <button className="bg-[#173c26] text-white pl-7 pr-4 py-3 rounded-full text-[13px] inline-flex items-center gap-3 hover:scale-105 transition-transform">
            View Menu <ArrowRight size={16} />
          </button>
        </motion.div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10 justify-self-center w-full max-w-[430px] aspect-[4/5] overflow-hidden shadow-[0_22px_50px_rgba(22,38,24,0.25)]"
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ duration: 0.35 }}
        >
          <img
            src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1000&q=80"
            alt="Matcha hero"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </section>

      <section className="max-w-[1200px] mx-auto px-5 md:px-8 pb-24">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-3 gap-4"
        >
          <motion.article whileHover={{ y: -5, scale: 1.01 }} transition={{ duration: 0.25 }} className="bg-[#f6f4ee] rounded-xl border border-[#1e312314] p-6 min-h-[240px]">
            <Sparkles size={18} className="text-[#23442f]" />
            <h3 className="mt-4 text-[22px]">House Signatures</h3>
            <p className="mt-3 text-[13px] leading-6 text-[#2f3a30b2]">Layered textures, slow extraction, and origin-forward flavor structure.</p>
          </motion.article>
          <motion.article whileHover={{ y: -5, scale: 1.01 }} transition={{ duration: 0.25 }} className="bg-[#173c26] text-white rounded-xl p-6 min-h-[240px]">
            <CupSoda size={18} />
            <h3 className="mt-4 text-[22px]">Seasonal Flights</h3>
            <p className="mt-3 text-[13px] leading-6 text-white/75">Limited menu drops inspired by harvest windows and regional pairings.</p>
          </motion.article>
          <motion.article whileHover={{ y: -5, scale: 1.01 }} transition={{ duration: 0.25 }} className="bg-[#e2ddd1] rounded-xl p-6 min-h-[240px]">
            <Leaf size={18} className="text-[#23442f]" />
            <h3 className="mt-4 text-[22px]">Farm to Cup</h3>
            <p className="mt-3 text-[13px] leading-6 text-[#2f3a30b2]">Transparent sourcing and small-batch roasts with traceable lots.</p>
          </motion.article>
        </motion.div>
      </section>

      {/* Horizontal Scroll Section - Now locks 1:1 with native scroll perfectly */}
      <section
        id="flavors"
        ref={flavorsSectionRef}
        className="bg-[#e9e5dc] border-y border-[#1e312314]"
        style={{ height: horizontalDistance > 0 ? `calc(100vh + ${horizontalDistance}px)` : '100vh' }}
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
          <div className="max-w-[1200px] w-full mx-auto px-5 md:px-8 py-16">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
              <div>
                <p className="uppercase tracking-[0.2em] text-[11px] text-[#2f3a30b2]">Seasonal Menu</p>
                <h2 className="mt-2 text-[28px]">Signature Flavors</h2>
              </div>
            </div>

            <div ref={flavorsViewportRef} className="mt-10 overflow-hidden">
              {/* Bound to horizontalX (no spring) so it unpins precisely when the track ends */}
              <motion.div ref={flavorsTrackRef} style={{ x: horizontalX }} className="flex gap-5 min-w-max pr-5 will-change-transform">
                {signatureFlavors.map((item) => (
                  <article
                    key={item.title}
                    className="w-[290px] md:w-[340px] bg-[#f5f3ed] rounded-xl border border-[#1e312314] overflow-hidden snap-start"
                  >
                    <img src={item.image} alt={item.title} className="h-[260px] w-full object-cover" />
                    <div className="p-5">
                      <h3 className="text-[20px] leading-tight">{item.title}</h3>
                      <p className="text-[13px] leading-6 text-[#2f3a30b2] mt-2">{item.note}</p>
                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-[22px]">{item.price}</span>
                        <button className="h-8 w-8 rounded-full bg-[#173c26] text-white grid place-items-center hover:scale-110 transition-transform">
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-5 md:px-8 py-20">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-3 gap-4"
        >
          <article className="rounded-xl overflow-hidden relative min-h-[280px]">
            <img
              src="https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=900&q=80"
              alt="Texture"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/35 p-6 flex flex-col justify-end text-white">
              <p className="text-[11px] tracking-[0.18em] uppercase">Flavor Mood</p>
              <h3 className="text-[24px] mt-2">Cocoa, Citrus, Cedar</h3>
            </div>
          </article>
          <article className="bg-[#173c26] text-white rounded-xl p-7 min-h-[280px] flex flex-col justify-between">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-white/70">Chef Pairing</p>
              <h3 className="text-[26px] mt-3">Roast + Dessert Flights</h3>
              <p className="mt-4 text-[13px] leading-6 text-white/75">
                Curated sweet and savory pairings designed for each roast profile and extraction style.
              </p>
            </div>
            <button className="text-[13px] inline-flex items-center gap-2 hover:text-white/80 transition-colors">
              Explore Pairings <ArrowRight size={14} />
            </button>
          </article>
          <article className="rounded-xl border border-[#1e312314] bg-[#f6f4ee] p-7 min-h-[280px]">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#2f3a30b2]">Studio Hours</p>
            <h3 className="text-[26px] mt-3">Daily Brew Theatre</h3>
            <div className="mt-6 space-y-3 text-[14px] text-[#2f3a30d6]">
              <p>08:00 AM - Slow Brew Service</p>
              <p>11:30 AM - Cupping Session</p>
              <p>05:00 PM - Sunset Espresso Ritual</p>
            </div>
          </article>
        </motion.div>
      </section>

      <section id="rituals" className="relative py-28 text-white">
        <img
          src="https://images.unsplash.com/photo-1442550528053-c431ecb55509?auto=format&fit=crop&w=1800&q=80"
          alt="Brewing ritual"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/70" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-8">
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="max-w-[760px] text-center mx-auto">
            <p className="tracking-[0.2em] text-[11px] text-white/80">THE ART OF SLOW</p>
            <motion.h2 initial={{ opacity: 0, letterSpacing: '0.2em' }} whileInView={{ opacity: 1, letterSpacing: '0em' }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mt-3 text-[30px]">The Brewing Ritual</motion.h2>
            <p className="mt-5 text-[15px] italic text-white/90 leading-8">
              "Coffee is not just a drink; it is a six-minute meditation on patience, temperature, and the pursuit of the perfect bloom."
            </p>
          </motion.div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ritualSteps.map((step) => (
              <motion.article
                key={step.title}
                variants={reveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5"
              >
                <step.icon size={18} className="text-[#d3e7bf]" />
                <h3 className="mt-4 text-[18px]">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-white/75">{step.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-5 md:px-8 py-20">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          className="rounded-2xl bg-[#111a14] text-white overflow-hidden grid md:grid-cols-2"
        >
          <div className="p-8 md:p-12">
            <p className="text-[11px] tracking-[0.2em] uppercase text-white/65">Reserve Experience</p>
            <h3 className="text-[32px] mt-4 leading-tight">Midnight Pour Session</h3>
            <p className="mt-5 text-[14px] leading-7 text-white/75">
              An intimate late-evening brew experience with guided tastings, rare lots, and atmospheric soundtrack curation.
            </p>
            <button className="mt-8 border border-white/40 rounded-full px-6 py-3 text-[13px] inline-flex gap-2 items-center hover:bg-white hover:text-black transition-colors">
              Join Waitlist <ArrowRight size={14} />
            </button>
          </div>
          <div className="min-h-[320px] md:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
              alt="Evening coffee"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </section>

      <section id="about" className="bg-[#5d7248] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-10 items-center text-white">
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="relative" whileHover={{ y: -4 }}>
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80"
              alt="Roastery"
              className="rounded-xl w-full h-[520px] object-cover"
            />
            <div className="absolute right-5 -bottom-7 bg-[#efede7] text-[#1f261f] rounded-lg px-7 py-5 shadow-lg">
              <p className="text-[35px] leading-none">Est. 1994</p>
              <p className="uppercase tracking-[0.16em] text-[10px] mt-2">Local Craft</p>
            </div>
          </motion.div>

          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="max-w-[460px]">
            <p className="uppercase tracking-[0.2em] text-[11px] text-white/70">About The Brew</p>
            <h2 className="mt-4 text-[30px]">Crafted with Heart and Soil.</h2>
            <p className="mt-6 text-[14px] leading-8 text-white/85">
              Our journey began in a small urban loft with a single vintage roaster and a mission to bring the sophistication of nature back into the city.
            </p>
            <p className="mt-4 text-[14px] leading-8 text-white/85">
              Every bean is sourced from farmers who share our commitment to regenerative agriculture. We roast in small batches, preserving each lot's character.
            </p>
            <button className="mt-8 border border-white rounded-full px-6 py-3 text-[13px] hover:bg-white hover:text-[#5d7248] transition-colors">Our Sustainability Pledge</button>
          </motion.div>
        </div>
      </section>

      <section id="journal" className="py-20 max-w-[1200px] mx-auto px-5 md:px-8">
        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} className="flex justify-between items-end gap-5 flex-wrap">
          <div>
            <p className="uppercase tracking-[0.2em] text-[11px] text-[#2f3a30b2]">From The Journal</p>
            <h2 className="mt-2 text-[28px]">Pairings, Methods, Origins</h2>
          </div>
          <button className="text-[13px] text-[#173c26] inline-flex gap-2 items-center hover:opacity-70 transition-opacity">Read all notes <ArrowRight size={14} /></button>
        </motion.div>

        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {[
            {
              title: 'Why Low-Temp Extraction Changes Sweetness',
              image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
            },
            {
              title: 'Building a Balanced Matcha Milk Texture',
              image: 'https://images.unsplash.com/photo-1557006021-b85faa2bc5e2?auto=format&fit=crop&w=900&q=80',
            },
            {
              title: 'The Difference Between Natural and Washed Lots',
              image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=900&q=80',
            },
          ].map((entry) => (
            <motion.article
              key={entry.title}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
              whileHover={{ y: -6 }}
              className="bg-[#f5f3ed] rounded-xl overflow-hidden border border-[#1e312314] cursor-pointer"
            >
              <img src={entry.image} alt={entry.title} className="w-full h-[220px] object-cover" />
              <div className="p-5">
                <h3 className="text-[20px] leading-tight">{entry.title}</h3>
                <button className="mt-4 text-[13px] text-[#173c26] inline-flex gap-2 items-center">Open article <ArrowRight size={14} /></button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[#101813] text-white">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
          className="max-w-[900px] mx-auto text-center px-5"
        >
          <p className="uppercase tracking-[0.2em] text-[11px] text-white/60">Private Tasting</p>
          <h2 className="mt-3 text-[34px]">Book a Slow-Brew Session</h2>
          <p className="mt-4 text-[14px] leading-7 text-white/75">Experience guided tasting flights, roast demos, and technique workshops in our studio.</p>
          <button className="mt-8 bg-[#d7e6c5] text-[#13261a] px-6 py-3 rounded-full text-[13px] inline-flex items-center gap-2 hover:bg-white transition-colors">
            Reserve A Seat <ShoppingBag size={14} />
          </button>
        </motion.div>
      </section>

      <footer id="contact" className="bg-[#efede7] py-8 border-t border-[#1e312314]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between text-[12px] text-[#2f3a30b2]">
          <div>
            <p className="text-[#1d241c] text-[15px] font-medium">Artisanal Brews</p>
            <p className="mt-1">© 2024 Artisanal Brews. Crafted with ritual.</p>
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="#" className="hover:text-[#1d241c] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#1d241c] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#1d241c] transition-colors">Sustainability</a>
            <a href="#" className="hover:text-[#1d241c] transition-colors">Careers</a>
          </div>
          <div className="flex gap-3">
            <button className="h-8 w-8 rounded-full border border-[#1f33252b] grid place-items-center text-[#1d241c] hover:bg-[#1d241c] hover:text-white transition-colors">
              <Share2 size={14} />
            </button>
            <button className="h-8 w-8 rounded-full border border-[#1f33252b] grid place-items-center text-[#1d241c] hover:bg-[#1d241c] hover:text-white transition-colors">
              <AtSign size={14} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;