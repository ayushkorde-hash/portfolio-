"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, Moon, Pause, Play, Sun, Volume1, Volume2, VolumeX, Phone, CreditCard, X } from "lucide-react";
import { experience, profile, projects, skillGroups, skillIconSlugs, socialLinks } from "@/lib/portfolio";

const panels = ["Cover", "About", "Selected work", "Choose a plan", "Project focus", "Toolkit", "Highlights", "Contact"];
const germanQuotes = [
  { original: "Es ist nicht genug zu wissen; man muss es auch anwenden. Es ist nicht genug zu wollen; man muss es auch tun.", meaning: "Knowing is not enough; we must apply it. Wanting is not enough; we must act.", source: "GOETHE · MAXIMEN UND REFLEXIONEN" },
  { original: "Wer immer strebend sich bemüht, den können wir erlösen.", meaning: "Whoever keeps striving with all their effort can be redeemed.", source: "GOETHE · FAUST II" },
  { original: "Nur der verdient sich Freiheit wie das Leben, der täglich sie erobern muß.", meaning: "Only those earn freedom and life who must win them anew each day.", source: "GOETHE · FAUST II" },
  { original: "Es irrt der Mensch, solang er strebt.", meaning: "A person may lose their way as long as they keep striving.", source: "GOETHE · FAUST I" },
];

export default function ExperienceDeck() {
  const [active, setActive] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selectedPlan, setSelectedPlan] = useState<"Basic" | "Premium" | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [musicFinished, setMusicFinished] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.24);
  const audioRef = useRef<HTMLAudioElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const navigate = useCallback((index: number) => {
    if (index < 0 || index >= panels.length) return;
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(index);
  }, []);
  const next = useCallback(() => navigate(Math.min(active + 1, panels.length - 1)), [active, navigate]);
  const previous = useCallback(() => navigate(Math.max(active - 1, 0)), [active, navigate]);
  const choosePlan = (plan: "Basic" | "Premium") => {
    setSelectedPlan(plan);
    window.setTimeout(() => document.getElementById("plan-payment")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  };

  useEffect(() => {
    const stored = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (audioRef.current) {
      void audioRef.current.play().then(() => setPlaying(true)).catch(() => setAutoplayBlocked(true));
    }
    const themeFrame = window.requestAnimationFrame(() => setTheme(stored));
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.chapter));
    }, { threshold: [0.35, 0.55, 0.75] });
    sectionRefs.current.forEach(section => section && observer.observe(section));
    return () => { window.cancelAnimationFrame(themeFrame); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  useEffect(() => {
    const timer = window.setInterval(() => setQuoteIndex(index => (index + 1) % germanQuotes.length), 7000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setProfileOpen(false); setMobileMenuOpen(false); return; }
      if (profileOpen) return;
      if (["ArrowDown", "ArrowRight", "PageDown"].includes(event.key)) { event.preventDefault(); next(); }
      if (["ArrowUp", "ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); previous(); }
      if (event.key === "Home") { event.preventDefault(); navigate(0); }
      if (event.key === "End") { event.preventDefault(); navigate(panels.length - 1); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, previous, navigate, profileOpen]);

  const toggleTheme = () => {
    const updated = theme === "dark" ? "light" : "dark";
    setTheme(updated);
    document.documentElement.dataset.theme = updated;
    try { localStorage.setItem("ayush-portfolio-theme", updated); } catch { /* Keep the current session preference. */ }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio || musicFinished) return;
    if (audio.paused) {
      try { await audio.play(); setPlaying(true); setAutoplayBlocked(false); } catch { setPlaying(false); setAutoplayBlocked(true); }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const skillMark = (name: string) => {
    const slug = skillIconSlugs[name];
    const mask = slug ? { maskImage: `url(https://cdn.simpleicons.org/${slug})`, WebkitMaskImage: `url(https://cdn.simpleicons.org/${slug})` } : undefined;
    return <span className={`deck-skill-mark${slug ? " has-logo" : ""}`} style={mask} aria-hidden="true">{slug ? "" : name.slice(0, 2).toUpperCase()}</span>;
  };

  return <main className={`experience-deck ${theme}`}>
    <div className="deck-grain" aria-hidden="true" />
    <audio ref={audioRef} src="/audio/succession-theme.mp3" preload="metadata" onEnded={() => { setPlaying(false); setMusicFinished(true); }} />
    <header className="deck-header">
      <button className="deck-brand" type="button" onClick={() => setProfileOpen(open => !open)} aria-expanded={profileOpen} aria-controls="builder-profile"><strong>AK</strong><span />AYUSH KORDE</button>
      <nav className="deck-header-center" aria-label="Portfolio pages"><Link href="/about">ABOUT</Link><Link href="/projects">WORK</Link><Link href="/plans">PLANS</Link><Link href="/toolkit">TOOLKIT</Link><Link href="/highlights">HIGHLIGHTS</Link><Link href="/team-up">TEAM UP</Link><Link href="/hire-me">HIRE ME</Link><Link href="/contact">CONTACT</Link><span>{String(active + 1).padStart(2, "0")} / {String(panels.length).padStart(2, "0")}</span></nav>
      <div className="deck-header-actions"><div className="deck-audio-controls"><button className="deck-audio-play" type="button" onClick={toggleMusic} disabled={musicFinished} aria-label={musicFinished ? "Music finished" : playing ? "Pause portfolio music" : "Play portfolio music"} title={musicFinished ? "Music finished" : playing ? "Pause music" : "Play music"}>{playing ? <Pause size={13}/> : <Play size={13}/>}</button>{autoplayBlocked && <button className="deck-audio-hint" type="button" onClick={toggleMusic}>TAP TO START</button>}<label className="deck-volume-label" htmlFor="portfolio-volume">{volume === 0 || muted ? <Volume1 size={13}/> : <Volume2 size={13}/>}</label><input id="portfolio-volume" aria-label="Music volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={event => { const next = Number(event.target.value); setVolume(next); if (audioRef.current) audioRef.current.volume = next; }} /><button className="deck-audio-mute" type="button" onClick={() => { const next = !muted; setMuted(next); if (audioRef.current) audioRef.current.muted = next; }} aria-label={muted ? "Unmute music" : "Mute music"} title={muted ? "Unmute" : "Mute"}>{muted ? <VolumeX size={13}/> : <Volume2 size={13}/>}</button></div><a className="deck-resume" href="/resume">Résumé <ArrowUpRight size={13}/></a><button className="deck-theme" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>{theme === "dark" ? <Sun size={15}/> : <Moon size={15}/>}</button><button className="deck-mobile-menu-toggle" type="button" onClick={() => setMobileMenuOpen(open => !open)} aria-expanded={mobileMenuOpen} aria-controls="deck-mobile-nav" aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}>{mobileMenuOpen ? <X size={18}/> : <Menu size={18}/>}</button></div>
    </header>
    <nav className="deck-mobile-nav" id="deck-mobile-nav" aria-label="Mobile portfolio pages" hidden={!mobileMenuOpen}>{[["About", "/about"], ["Work", "/projects"], ["Plans", "/plans"], ["Toolkit", "/toolkit"], ["Highlights", "/highlights"], ["Team Up", "/team-up"], ["Hire Me", "/hire-me"], ["Contact", "/contact"], ["Résumé", "/resume"]].map(([label, href]) => <Link href={href} key={href} onClick={() => setMobileMenuOpen(false)}>{label}<ArrowUpRight size={14}/></Link>)}</nav>

    {profileOpen && <aside className="deck-profile-card" id="builder-profile" aria-label="Ayush Korde profile"><div className="deck-profile-heading"><div><p className="deck-kicker">BUILDER PROFILE</p><h2>Ayush Korde</h2></div><button type="button" aria-label="Close profile" onClick={() => setProfileOpen(false)}>×</button></div><p className="deck-profile-meta">{profile.role}<br/>{profile.location}<br/>BE Information Technology · Class of {profile.graduation}</p><div className="deck-profile-contact"><a href={`mailto:${profile.email}`}>PERSONAL EMAIL <strong>{profile.email}</strong></a><a href={`mailto:${profile.collegeEmail}`}>COLLEGE EMAIL <strong>{profile.collegeEmail}</strong></a><a href="tel:+919405635470">MOBILE <strong>{profile.phone}</strong></a><p>STUDYING AT <strong>{profile.college}</strong></p></div><div className="deck-profile-socials">{socialLinks.map(link => <a href={link.href} key={link.label} target="_blank" rel="noreferrer"><span>{link.label}</span><small>{link.handle}</small><ArrowUpRight size={13}/></a>)}</div></aside>}

    <div className="deck-stage"><div className="deck-sections">
      {panels.map((panel, index) => <section key={panel} id={`chapter-${index}`} ref={element => { sectionRefs.current[index] = element; }} data-chapter={index} className={`deck-slide deck-slide-${index}`} aria-label={`${panel} section`}>
        {index === 0 && <>
          <Image className="deck-cover-image" src="/images/luminous-form.jpg" alt="Luminous digital figure emerging from a dark field of light." fill priority sizes="100vw"/><div className="deck-cover-shade"/>
          <div className="deck-cover-copy"><p className="deck-kicker"><i/> INDEPENDENT BUILDER <b/> NASHIK, INDIA</p><p className="deck-mini-label">SOFTWARE ENGINEERING · FULL-STACK · APPLIED AI</p><h1>PORT<br className="cover-mobile-break"/>FOLIO<span>.</span></h1><p className="deck-cover-subtitle">Products, systems &amp; ideas<br/>built with intention.</p><nav className="deck-cover-shortcuts" aria-label="Explore portfolio"><Link href="/about"><span>01</span> ABOUT <ArrowUpRight size={12}/></Link><Link href="/projects"><span>02</span> WORK <ArrowUpRight size={12}/></Link><Link href="/plans"><span>03</span> PLANS <ArrowUpRight size={12}/></Link></nav><div className="deck-cover-quote" aria-live="off"><span className="deck-cover-quote-label">A THOUGHT TO BUILD BY <b>{String(quoteIndex + 1).padStart(2,"0")} / {String(germanQuotes.length).padStart(2,"0")}</b></span><p key={quoteIndex} className="deck-cover-quote-original">“{germanQuotes[quoteIndex].original}”</p><p className="deck-cover-quote-meaning">{germanQuotes[quoteIndex].meaning}</p><span className="deck-cover-quote-source">{germanQuotes[quoteIndex].source} · ROTATES EVERY 7 SEC</span></div><div className="deck-cover-meta"><span>AYUSH KORDE</span><span>CLASS OF {profile.graduation}</span></div><button className="deck-next-cta" type="button" onClick={next}>STEP INSIDE <ArrowDownRight size={15}/></button></div>
          <span className="deck-image-caption">FIG. 01 / DIGITAL IDENTITY</span>
        </>}

        {index === 1 && <div className="deck-content deck-about"><div className="deck-about-copy"><p className="deck-kicker">01 / ABOUT THE BUILDER</p><h2>CURIOUS BY<br/><span>NATURE</span><span>.</span></h2><p className="deck-lead">I’m Ayush Korde, an IT engineering student exploring the space where thoughtful products, full-stack engineering and applied AI meet.</p><p className="deck-body">I like turning ambiguous problems into clear, usable software. I build across the interface, data flow and underlying logic, and use AI where it adds real value.</p><div className="deck-stats"><div><strong>8.05</strong><span>CGPA / 10</span></div><div><strong>2028</strong><span>GRADUATION</span></div><div><strong>12+</strong><span>BUILDS &amp; STUDIES</span></div></div></div><figure className="deck-about-art"><Image src="/images/pinterest-human-machine.jpeg" alt="Human and machine anatomy merged in a technical blueprint illustration." fill sizes="(max-width: 760px) 86vw, 48vw"/><figcaption>HUMAN IDEAS / MACHINE PRECISION</figcaption></figure><div className="deck-experience-list"><p className="deck-kicker">SELECT EXPERIENCE</p>{experience.slice(0,3).map(item => <article key={item.title}><div><strong>{item.title}</strong><span>{item.role}</span></div><small>{item.period}</small><p>{item.note}</p></article>)}</div></div>}

        {index === 2 && <div className="deck-content deck-work"><div className="deck-section-heading"><p className="deck-kicker">02 / SELECTED WORK</p><h2>PROBLEMS FIRST.<br/><span>THEN THE BUILD.</span></h2><p>Product thinking, dependable systems and practical AI prototypes.</p></div><div className="deck-project-grid">{projects.map((project, item) => <article className={`deck-project-card deck-project-${item + 1}`} key={project.name}><div className="deck-project-top"><span>{String(item + 1).padStart(2, "0")} / {project.category.toUpperCase()}</span><span>{project.kind}</span></div><div className="deck-project-mark">{project.mark}</div><h3>{project.name}</h3><p>{project.summary}</p><div className="deck-project-tags">{project.tags.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}</div><div className="deck-project-links">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">LIVE DEMO <ArrowUpRight size={12}/></a>}{project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={12}/> SOURCE</a>}</div></article>)}</div><div className="deck-project-links deck-all-repos"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={13}/> BROWSE ALL 27 REPOSITORIES · AYUSH-170906 <ArrowUpRight size={12}/></a><a href={profile.githubAlt} target="_blank" rel="noreferrer"><Github size={13}/> BROWSE AYUSHKORDE-HASH REPOSITORIES <ArrowUpRight size={12}/></a></div></div>}

        {index === 3 && <div className="deck-content deck-plans"><div className="deck-section-heading"><p className="deck-kicker">03 / COLLABORATION OPTIONS</p><h2>CHOOSE A PLAN.<br/><span>BUILD IT RIGHT.</span></h2><p>Static websites, dynamic products and SaaS builds. Choose a starting scope; we’ll shape the details together.</p></div><div className="deck-plan-grid">
          <article className={`deck-plan-card ${selectedPlan === "Basic" ? "is-selected" : ""}`}><span className="deck-plan-label">01 / STATIC · ESSENTIAL</span><h3>Basic</h3><p className="deck-plan-summary">A fast, polished marketing site, portfolio, or café/creator website.</p><div className="deck-stack-logos">{["Next.js", "React", "Tailwind CSS", "Vercel"].map(name => <span className="deck-stack-badge" key={name}>{skillMark(name)}{name}</span>)}</div><ul><li>Responsive landing page or small static site</li><li>Menu, services, gallery, map, contact and enquiry links</li><li>Vercel hosting and custom-domain connection</li><li>SEO and performance setup; no database required for static content</li></ul><div className="deck-plan-facts"><span><b>TYPE</b> Static website</span><span><b>HOSTING</b> Vercel deployment</span><span><b>DOMAIN</b> Connect your domain; registration billed separately</span></div><button className="deck-plan-select" type="button" aria-pressed={selectedPlan === "Basic"} onClick={() => choosePlan("Basic")}>{selectedPlan === "Basic" ? "BASIC SELECTED ✓" : "CHOOSE BASIC"}</button></article>
          <article className={`deck-plan-card deck-plan-featured ${selectedPlan === "Premium" ? "is-selected" : ""}`}><span className="deck-plan-label">02 / DYNAMIC · SAAS READY</span><h3>Premium</h3><p className="deck-plan-summary">A full web application for products that need accounts, data, workflows and dashboards.</p><div className="deck-stack-logos">{["Next.js", "TypeScript", "Supabase", "Vercel", "PostgreSQL", "Redis"].map(name => <span className="deck-stack-badge" key={name}>{skillMark(name)}{name}</span>)}</div><ul><li>Multi-page dynamic website, dashboard or SaaS MVP</li><li>Supabase Postgres database, auth, storage and role-based access</li><li>APIs, admin tools, analytics and integrations as scoped</li><li>Vercel hosting, custom-domain setup and production handoff</li></ul><div className="deck-plan-facts"><span><b>TYPE</b> Dynamic app / SaaS MVP</span><span><b>HOSTING</b> Vercel; usage plan agreed per project</span><span><b>DATABASE</b> Supabase Postgres; provider charges separate</span><span><b>DOMAIN</b> Connect your domain; registration billed separately</span></div><button className="deck-plan-select" type="button" aria-pressed={selectedPlan === "Premium"} onClick={() => choosePlan("Premium")}>{selectedPlan === "Premium" ? "PREMIUM SELECTED ✓" : "CHOOSE PREMIUM"}</button></article>
        </div><div className="deck-service-fit"><p className="deck-kicker">PRODUCTS I CAN HELP BUILD</p><div><span>SaaS MVPs &amp; subscription dashboards</span><span>Early-stage product prototypes</span><span>Café menus, ordering &amp; reservation flows</span><span>Business websites &amp; lead-generation tools</span><span>Internal admin panels &amp; automation</span><span>AI-assisted workflows &amp; data products</span></div></div>
          {selectedPlan && <section className="deck-plan-payment" id="plan-payment" aria-live="polite"><div><p className="deck-kicker">NEXT / {selectedPlan.toUpperCase()} PROJECT KICKOFF</p><h3>Payment &amp; contact</h3><p>Share your idea, must-have features and target date. I’ll confirm the scope and quote first; after you approve, I’ll send an invoice or payment link with the agreed payment method.</p><small>Hosting, domain registration and paid API/database usage are listed separately in the quote. No charge is made by selecting a plan.</small></div><div className="deck-plan-payment-actions"><a href={`mailto:${profile.email}?subject=${encodeURIComponent(`${selectedPlan} plan — project enquiry`)}&body=${encodeURIComponent(`Hi Ayush, I’m interested in the ${selectedPlan} plan.\n\nProject idea:\nKey features:\nTarget date:\nBudget range:`)}`}><Mail size={15}/> REQUEST QUOTE &amp; PAYMENT DETAILS <ArrowUpRight size={13}/></a><a href="tel:+919405635470"><Phone size={15}/> +91 9405635470</a><span><CreditCard size={15}/> Invoice/payment link after scope approval</span></div></section>}
          <p className="deck-plan-note">Cloud provider, domain and paid-service charges are agreed separately before a project starts.</p></div>}

        {index === 4 && <div className="deck-content deck-focus"><div className="deck-focus-art"><Image src="/images/pinterest-wireframe-hands.jpeg" alt="Wireframe illustration of a human hand reaching toward an astronaut." fill sizes="(max-width: 760px) 86vw, 50vw"/><span>CASE / 01</span><small>HUMAN-CENTERED SYSTEMS</small></div><div className="deck-focus-copy"><p className="deck-kicker">04 / PROJECT SPOTLIGHT</p><p className="deck-focus-index">01 — CIVIC TECHNOLOGY</p><h2>KUMBH<br/>SETU<span>.</span></h2><p className="deck-lead">A field-to-control-room platform for coordination and response during mass gatherings.</p><p className="deck-body">Designed around the gap between on-ground signals and centralized response. The project brief also explores a Sarvam AI integration.</p><div className="deck-focus-tags"><span>FIELD OPERATIONS</span><span>CONTROL ROOM</span><span>SARVAM AI</span></div><a className="deck-inline-link" href={profile.github} target="_blank" rel="noreferrer">FOLLOW THE BUILD <ArrowUpRight size={14}/></a></div></div>}

        {index === 5 && <div className="deck-content deck-toolkit"><Image className="deck-toolkit-art" src="/images/pinterest-dev-workspace.jpeg" alt="Monochrome developer workspace with multiple screens." fill sizes="100vw"/><div className="deck-section-heading"><p className="deck-kicker">05 / ENGINEERING TOOLKIT</p><h2>TOOLS I REACH FOR.<br/><span>THINGS I KEEP LEARNING.</span></h2><p>Skills from my engineering work, internships and public repositories.</p></div><div className="deck-tool-groups">{skillGroups.map((group, item) => <article key={group.name}><span className="deck-tool-num">{String(item + 1).padStart(2, "0")}</span><div className="deck-tool-group-content"><h3>{group.name}</h3><div className="deck-skill-cloud">{group.items.map(skill => <span className="deck-skill-chip" key={skill}>{skillMark(skill)}{skill}</span>)}</div></div></article>)}<article><span className="deck-tool-num">{String(skillGroups.length + 1).padStart(2, "0")}</span><div className="deck-tool-group-content"><h3>Languages</h3><div className="deck-skill-cloud">{["English", "Marathi", "Hindi", "German (A1)"].map(skill => <span className="deck-skill-chip" key={skill}>{skillMark(skill)}{skill}</span>)}</div></div></article></div><div className="deck-software-note"><span>WORKING PRINCIPLE</span><strong>Make it useful.<br/>Make it dependable.</strong></div></div>}

        {index === 6 && <div className="deck-content deck-highlights"><div className="deck-section-heading"><p className="deck-kicker">06 / HIGHLIGHTS &amp; COMMUNITY</p><h2>GOOD WORK<br/><span>IS SHARED WORK.</span></h2><p>Learning in public, competing with teams and making room for others to build.</p></div><div className="deck-highlight-grid"><article className="deck-highlight-feature"><span>RESEARCH / AVISHKAR</span><strong>District<br/>&amp; Zonal<br/><em>Winner</em><span>.</span></strong><small>AVISHKAR RESEARCH CONVENTION</small></article><div className="deck-highlight-list"><article><span>01 / HACKATHON</span><h3>Smart India Hackathon</h3><p>College internal round winner.</p></article><article><span>02 / COMMUNITY</span><h3>Google Student Ambassador</h3><p>West Region representative.</p></article><article><span>03 / LEADERSHIP</span><h3>Co-founder, CodeRise</h3><p>Helping student builders learn and collaborate.</p></article><article><span>04 / RECOGNITION</span><h3>PVGHACKHUB National Hackathon</h3><p>1st place · 24-hour blockchain build.</p></article><article><span>05 / RECOGNITION</span><h3>upXgen Hackathon 2026</h3><p>1st runner-up · AI predictive maintenance.</p></article></div></div></div>}

        {index === 7 && <><Image className="deck-contact-image" src="/images/pinterest/wireframe-handshake.jpeg" alt="A monochrome wireframe handshake representing collaboration." fill sizes="100vw"/><div className="deck-contact-shade"/><div className="deck-content deck-contact"><div><p className="deck-kicker">07 / REACH OUT</p><h2>LET’S MAKE<br/>SOMETHING<br/><span>MATTER.</span></h2><p className="deck-lead">Open to internships, product collaborations, SaaS builds and small-business projects—from an early-stage idea to a café ordering experience.</p></div><div className="deck-contact-links"><a href={`mailto:${profile.email}`}><Mail size={17}/><span><small>EMAIL</small><strong>{profile.email}</strong></span><ArrowUpRight size={14}/></a><a href="tel:+919405635470"><Phone size={17}/><span><small>PHONE</small><strong>+91 9405635470</strong></span><ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/><span><small>LINKEDIN</small><strong>Let’s connect</strong></span><ArrowUpRight size={14}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/><span><small>GITHUB · AYUSH-170906</small><strong>Repositories &amp; contributions</strong></span><ArrowUpRight size={14}/></a><a href={profile.githubAlt} target="_blank" rel="noreferrer"><Github size={17}/><span><small>GITHUB · AYUSHKORDE-HASH</small><strong>Portfolio, BankGuard &amp; AI for Bharat</strong></span><ArrowUpRight size={14}/></a></div><section className="deck-cofounder"><div className="deck-cofounder-image"><Image src="/images/cofounder-handshake.jpg" alt="A historic handshake, representing trust between potential co-founders." fill sizes="(max-width: 760px) 90vw, 38vw"/></div><div><p className="deck-kicker">BUILD SOMETHING TOGETHER</p><h3>Looking for a technical co-founder?</h3><p>Have a startup idea, SaaS product or small business you want to build? Tell me what you’re working on and where you need a partner.</p><a href="https://wa.me/919405635470?text=Hi%20Ayush%2C%20I%27m%20looking%20for%20a%20technical%20co-founder%20or%20product%20partner.%20Can%20we%20talk%3F" target="_blank" rel="noreferrer">MESSAGE ME ON WHATSAPP <ArrowUpRight size={14}/><strong>+91 9405635470</strong></a></div></section><p className="deck-contact-end">GOOD WORK STARTS WITH A CONVERSATION.</p></div></>}
      </section>)}
    </div></div>

    <div className="deck-progress" aria-hidden="true"><span style={{ width: `${((active + 1) / panels.length) * 100}%` }}/></div>
    <footer className="deck-footer"><div className="deck-footer-credit"><b className="deck-footer-mark">AK</b><span>© {new Date().getFullYear()} AYUSH KORDE · ALL RIGHTS RESERVED</span><small>DESIGNED &amp; DEVELOPED BY AYUSH KORDE</small></div><div className="deck-footer-availability"><i/> OPEN TO INTERNSHIPS · BUILDS · HACKATHONS</div><a className="deck-footer-cta" href={`mailto:${profile.email}`}>LET’S TALK <ArrowUpRight size={13}/></a></footer>
  </main>;
}
