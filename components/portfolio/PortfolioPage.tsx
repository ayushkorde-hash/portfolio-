"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Github, Mail, Moon, Pause, Play, Sun, Volume2, VolumeX, Phone, CreditCard } from "lucide-react";
import { certifications, communities, experience, profile, projects, recognitions, skillGroups, skillIconSlugs, socialLinks } from "@/lib/portfolio";

type PageKey = "home" | "about" | "projects" | "plans" | "toolkit" | "highlights" | "team-up" | "hire-me" | "contact";

const navigation: { label: string; href: string; key: PageKey }[] = [
  { label: "Home", href: "/home", key: "home" },
  { label: "About", href: "/about", key: "about" },
  { label: "Work", href: "/projects", key: "projects" },
  { label: "Plans", href: "/plans", key: "plans" },
  { label: "Toolkit", href: "/toolkit", key: "toolkit" },
  { label: "Highlights", href: "/highlights", key: "highlights" },
  { label: "Team Up", href: "/team-up", key: "team-up" },
  { label: "Hire Me", href: "/hire-me", key: "hire-me" },
  { label: "Contact", href: "/contact", key: "contact" },
];

const backgrounds: Record<PageKey, string> = {
  home: "/images/pinterest/wireframe-handshake.jpeg",
  about: "/images/pinterest/human-machine-blueprint.jpeg",
  projects: "/images/pinterest/hanging-screens.jpeg",
  plans: "/images/pinterest/code-statue.jpeg",
  toolkit: "/images/pinterest/developer-workspace.jpeg",
  highlights: "/images/pinterest/digital-king.jpeg",
  "team-up": "/images/cofounder-handshake.jpg",
  "hire-me": "/images/pinterest/developer-workspace.jpeg",
  contact: "/images/cofounder-handshake.jpg",
};

export default function PortfolioPage({ page }: { page: PageKey }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.24);
  const [selectedPlan, setSelectedPlan] = useState<"Basic" | "Premium" | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    let themeFrame = 0;
    try {
      const storedTheme = localStorage.getItem("ayush-portfolio-theme") === "light" ? "light" : "dark";
      themeFrame = window.requestAnimationFrame(() => setTheme(storedTheme));
    } catch { /* Keep dark mode. */ }
    const player = audio.current;
    if (player) {
      const savedTime = Number(sessionStorage.getItem("ayush-portfolio-audio-time") || 0);
      if (savedTime) player.currentTime = savedTime;
      void player.play().then(() => setPlaying(true)).catch(() => setBlocked(true));
    }
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setProfileOpen(false); };
    window.addEventListener("keydown", escape);
    return () => {
      if (themeFrame) window.cancelAnimationFrame(themeFrame);
      if (player && !Number.isNaN(player.currentTime)) sessionStorage.setItem("ayush-portfolio-audio-time", String(player.currentTime));
      window.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);

  const changeTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ayush-portfolio-theme", next); } catch { /* Session preference only. */ }
  };

  const toggleMusic = async () => {
    const player = audio.current;
    if (!player) return;
    if (player.paused) {
      try { await player.play(); setPlaying(true); setBlocked(false); } catch { setBlocked(true); }
    } else { player.pause(); setPlaying(false); }
  };

  const skillMark = (skill: string) => {
    const slug = skillIconSlugs[skill];
    const markStyle = slug ? { maskImage: `url(https://cdn.simpleicons.org/${slug})`, WebkitMaskImage: `url(https://cdn.simpleicons.org/${slug})` } : undefined;
    return <span className={`portfolio-skill-mark${slug ? " has-logo" : ""}`} style={markStyle} aria-hidden="true">{slug ? "" : skill.slice(0, 2).toUpperCase()}</span>;
  };

  return <main className={`portfolio-site ${theme} portfolio-page-${page}`}>
    <audio ref={audio} src="/audio/succession-theme.mp3" loop preload="metadata" onEnded={() => setPlaying(false)} />
    <header className="portfolio-site-header">
      <button className="portfolio-site-brand" type="button" onClick={() => setProfileOpen(value => !value)} aria-expanded={profileOpen} aria-controls="portfolio-profile"><b>AK</b><i/>AYUSH KORDE</button>
      <nav aria-label="Portfolio pages">{navigation.map(item => <Link href={item.href} key={item.key} aria-current={page === item.key ? "page" : undefined}>{item.label}</Link>)}</nav>
      <div className="portfolio-site-actions">
        <div className="portfolio-audio"><button type="button" onClick={toggleMusic} aria-label={playing ? "Pause music" : "Play music"}>{playing ? <Pause size={14}/> : <Play size={14}/>}</button>{blocked && <button className="audio-enable" type="button" onClick={toggleMusic}>TAP TO PLAY</button>}<button type="button" onClick={() => { const next = !muted; setMuted(next); if (audio.current) audio.current.muted = next; }} aria-label={muted ? "Unmute music" : "Mute music"}>{muted ? <VolumeX size={14}/> : <Volume2 size={14}/>}</button><input aria-label="Music volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={event => { const next = Number(event.target.value); setVolume(next); if (audio.current) audio.current.volume = next; }}/></div>
        <Link href="/resume" className="portfolio-resume-link">Résumé <ArrowUpRight size={13}/></Link>
        <button className="portfolio-theme-button" type="button" onClick={changeTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>{theme === "dark" ? <Sun size={15}/> : <Moon size={15}/>}</button>
      </div>
    </header>

    {profileOpen && <aside className="portfolio-profile-panel" id="portfolio-profile"><div><span>BUILDER PROFILE</span><button type="button" onClick={() => setProfileOpen(false)} aria-label="Close profile">×</button></div><h2>{profile.name}</h2><p>{profile.role}<br/>{profile.location}<br/>BE Information Technology · Class of {profile.graduation}</p><section><a href={`mailto:${profile.email}`}>PERSONAL EMAIL <b>{profile.email}</b></a><a href={`mailto:${profile.collegeEmail}`}>COLLEGE EMAIL <b>{profile.collegeEmail}</b></a><a href="tel:+919405635470">MOBILE <b>{profile.phone}</b></a><a href="/resume">RESUME <b>View full résumé</b></a></section><div>{socialLinks.map(link => <a href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label}<small>{link.handle}</small><ArrowUpRight size={12}/></a>)}</div></aside>}

    <section className={`portfolio-page-hero ${page === "home" ? "hero-home" : ""}`}>
      <Image className="portfolio-page-background" src={backgrounds[page]} alt="" fill priority sizes="100vw"/>
      <div className="portfolio-page-shade"/>
      {page === "home" ? <div className="portfolio-home-content"><p className="portfolio-page-kicker">INDEPENDENT BUILDER · NASHIK, INDIA</p><h1>PORT<br/><span>FOLIO.</span></h1><p>I’m Ayush Korde. I build useful software across product experiences, full-stack systems and applied AI.</p><div className="portfolio-home-links">{navigation.filter(item => item.key !== "home").map((item, index) => <Link href={item.href} key={item.key}><small>0{index + 1}</small><strong>{item.label}</strong><ArrowUpRight size={15}/></Link>)}</div><Link className="portfolio-enter-resume" href="/resume">VIEW MY RÉSUMÉ <ArrowDownRight size={16}/></Link></div> : <div className="portfolio-subpage-content"><p className="portfolio-page-kicker">{page.toUpperCase()} / AYUSH KORDE</p><h1>{page === "about" ? <>CURIOUS BY <span>NATURE.</span></> : page === "projects" ? <>WORK, BUILT TO <span>MATTER.</span></> : page === "plans" ? <>FROM IDEA TO <span>PRODUCT.</span></> : page === "toolkit" ? <>TOOLS I REACH FOR. <span>THINGS I KEEP LEARNING.</span></> : page === "highlights" ? <>GOOD WORK IS <span>SHARED WORK.</span></> : page === "team-up" ? <>BUILD SOMETHING <span>TOGETHER.</span></> : page === "hire-me" ? <>READY TO <span>CONTRIBUTE.</span></> : <>LET’S MAKE SOMETHING <span>MATTER.</span></>}</h1><div className="portfolio-page-body">{page === "about" && <><p className="portfolio-large-lead">Information Technology engineering student building at the intersection of thoughtful product design, full-stack development and applied AI.</p><p>Currently studying at {profile.college}. CGPA 8.05/10 · graduating {profile.graduation}. I turn ambiguous needs into clear interfaces, data flows and dependable software.</p><h2>EXPERIENCE</h2><div className="portfolio-entry-grid">{experience.map(item => <article key={item.title}><span>{item.period}</span><h3>{item.role}</h3><strong>{item.title}</strong><p>{item.note}</p></article>)}</div><h2>EDUCATION</h2><p>{profile.college} · Bachelor of Engineering, Information Technology · CGPA 8.05/10 · 2024–2028.</p></>}
        {page === "projects" && <><p className="portfolio-large-lead">Selected product builds, AI experiments and systems work. Each project links to its repository when it is available.</p><div className="portfolio-project-grid">{projects.map((project, index) => <article key={project.name}><small>{String(index + 1).padStart(2, "0")} / {project.category.toUpperCase()}</small><span className="project-ghost-mark">{project.mark}</span><h2>{project.name}</h2><p>{project.summary}</p><p>{project.detail}</p><div className="portfolio-tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="portfolio-project-links">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">LIVE DEMO <ArrowUpRight size={13}/></a>}{project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={13}/> SOURCE</a>}</div></article>)}</div><div className="portfolio-profile-repos"><a href={profile.github} target="_blank" rel="noreferrer">BROWSE ALL 27 REPOSITORIES · AYUSH-170906 <ArrowUpRight size={13}/></a><a href={profile.githubAlt} target="_blank" rel="noreferrer">BROWSE AYUSHKORDE-HASH REPOSITORIES <ArrowUpRight size={13}/></a></div></>}
        {page === "plans" && <><p className="portfolio-large-lead">Choose the starting scope. We’ll agree on features, timeline, provider costs and a quote before anything is paid.</p><div className="portfolio-plan-grid">{(["Basic", "Premium"] as const).map(plan => <article className={selectedPlan === plan ? "selected" : ""} key={plan}><small>{plan === "Basic" ? "STATIC · ESSENTIAL" : "DYNAMIC · SAAS READY"}</small><h2>{plan}</h2><div className="portfolio-tag-row">{(plan === "Basic" ? ["Next.js", "React", "Tailwind CSS", "Vercel"] : ["Next.js", "TypeScript", "Supabase", "Vercel", "PostgreSQL", "Redis"]).map(stack => <span key={stack}>{skillMark(stack)}{stack}</span>)}</div><ul>{(plan === "Basic" ? ["Marketing site, portfolio or café website", "Menu, gallery, maps, contact and SEO", "Static hosting and custom-domain setup", "No database needed for static content"] : ["Multi-page SaaS MVP, dashboard or web app", "Database, authentication, storage and APIs", "Admin workflows and role-based access", "Hosting, custom domain and production handoff"]).map(line => <li key={line}>{line}</li>)}</ul><button type="button" onClick={() => setSelectedPlan(plan)}>{selectedPlan === plan ? "SELECTED ✓" : `CHOOSE ${plan.toUpperCase()}`}</button></article>)}</div>{selectedPlan && <div className="portfolio-payment-panel"><div><small>{selectedPlan.toUpperCase()} / PROJECT KICKOFF</small><h2>Payment &amp; contact</h2><p>Request a quote with your idea, main features and target date. After scope approval, I’ll share an invoice or payment link and the agreed payment method. There is no charge for selecting a plan.</p><p className="provider-cost-note">Domain, hosting and paid API/database usage are listed separately in the quote.</p></div><div><a href={`mailto:${profile.email}?subject=${encodeURIComponent(`${selectedPlan} plan — project enquiry`)}&body=${encodeURIComponent(`Hi Ayush, I'm interested in the ${selectedPlan} plan.\n\nProject idea:\nFeatures:\nTarget date:\nBudget range:`)}`}><Mail size={15}/> REQUEST QUOTE &amp; PAYMENT DETAILS <ArrowUpRight size={13}/></a><a href="tel:+919405635470"><Phone size={15}/> {profile.phone}</a><span><CreditCard size={15}/> Invoice/payment link after approval</span></div></div>}<div className="portfolio-service-list"><h2>WHAT I CAN BUILD</h2><p>SaaS prototypes · café menus and ordering · booking systems · admin dashboards · lead-generation websites · AI workflows · data products.</p></div></>}
        {page === "toolkit" && <><p className="portfolio-large-lead">A broad, practical toolkit shaped by internships, freelance work and project builds.</p><div className="portfolio-skill-groups">{skillGroups.map((group, index) => <article key={group.name}><small>{String(index + 1).padStart(2, "0")}</small><h2>{group.name}</h2><div className="portfolio-skill-row">{group.items.map(skill => <span key={skill}>{skillMark(skill)}{skill}</span>)}</div></article>)}<article><small>06</small><h2>Languages</h2><div className="portfolio-skill-row">{["English", "Marathi", "Hindi", "German (A1)"].map(skill => <span key={skill}>{skillMark(skill)}{skill}</span>)}</div></article></div><h2>CONTINUOUS LEARNING</h2><ul className="portfolio-cert-list">{certifications.map(item => <li key={item}>{item}</li>)}</ul></>}
        {page === "highlights" && <><p className="portfolio-large-lead">Research recognition, hackathon results and community leadership gathered along the way.</p><div className="portfolio-award-grid">{recognitions.map((award, index) => <article key={award.title}><small>{String(index + 1).padStart(2, "0")} / RECOGNITION</small><h2>{award.title}</h2><p>{award.state}</p></article>)}</div><div className="portfolio-service-list"><h2>COMMUNITY &amp; LEADERSHIP</h2><p>{communities.join(" · ")} · Microsoft Learn Student Ambassador · Co-founder and Head of Growth, CodeRise.</p></div><p className="portfolio-photo-note">Award and speaking photos can be added here when you share them.</p></>}
        {page === "team-up" && <><p className="portfolio-large-lead">Have an early-stage idea? I’m looking to contribute as a technical partner on useful products—from first prototype to a dependable launch.</p><div className="portfolio-collab-grid"><article><small>01 / STARTUPS</small><h2>Build with a team that ships.</h2><p>I can work across product design, frontend, backend, databases and applied AI to turn an idea into a working SaaS MVP.</p></article><article><small>02 / HACKATHONS</small><h2>Want a builder on your team?</h2><p>I enjoy fast, collaborative builds: shaping the problem, splitting work, integrating the stack and presenting a clear demo.</p></article><article><small>03 / SMALL BUSINESS</small><h2>Make everyday work simpler.</h2><p>From café ordering and booking flows to internal dashboards and automation, let’s solve a real operational need.</p></article></div><blockquote className="portfolio-collab-quote">“A strong idea becomes a product when the right people build it together.”</blockquote><div className="portfolio-cta-row"><a href="https://wa.me/919405635470?text=Hi%20Ayush%2C%20I%27d%20like%20to%20team%20up%20on%20a%20startup%20or%20hackathon." target="_blank" rel="noreferrer">LET’S TEAM UP ON WHATSAPP <ArrowUpRight size={15}/></a><a href={`mailto:${profile.email}?subject=${encodeURIComponent("Team up / startup collaboration")}`}>EMAIL THE IDEA <Mail size={15}/></a></div></>}
        {page === "hire-me" && <><p className="portfolio-large-lead">Versatile engineering student ready to contribute to internships, project teams and scoped freelance builds.</p><div className="portfolio-collab-grid"><article><small>01 / INTERNSHIP</small><h2>Software &amp; full-stack roles</h2><p>React, TypeScript, APIs, Supabase, data flows and production feature work—backed by current software-development internship experience.</p></article><article><small>02 / AUTOMATION &amp; DATA</small><h2>Make repetitive work faster.</h2><p>Python automation, scraping pipelines, data processing and validation, with experience handling 15,000+ records per daily run.</p></article><article><small>03 / APPLIED AI</small><h2>Prototype useful AI systems.</h2><p>RAG, machine learning and reinforcement-learning projects, plus the product thinking to keep a prototype grounded in its actual use case.</p></article></div><blockquote className="portfolio-collab-quote">“Give me a problem worth solving; I’ll bring curiosity, range and the discipline to ship.”</blockquote><div className="portfolio-cta-row"><a href={`mailto:${profile.email}?subject=${encodeURIComponent("Internship or project opportunity")}`}>DISCUSS AN OPPORTUNITY <Mail size={15}/></a><a href="/resume">VIEW RÉSUMÉ <ArrowUpRight size={15}/></a><a href="https://wa.me/919405635470?text=Hi%20Ayush%2C%20I%27d%20like%20to%20discuss%20an%20internship%20or%20project%20opportunity." target="_blank" rel="noreferrer">WHATSAPP <ArrowUpRight size={15}/></a></div><p className="portfolio-page-note">Experience includes LevelUp Solutions, Mindrift, freelance automation and virtual consulting/data-analysis projects.</p></>}
        {page === "contact" && <><p className="portfolio-large-lead">Open to internships, meaningful collaborations, SaaS builds and small-business projects.</p><div className="portfolio-contact-grid"><a href={`mailto:${profile.email}`}><Mail/><small>PERSONAL EMAIL</small><strong>{profile.email}</strong><ArrowUpRight/></a><a href={`mailto:${profile.collegeEmail}`}><Mail/><small>COLLEGE EMAIL</small><strong>{profile.collegeEmail}</strong><ArrowUpRight/></a><a href="tel:+919405635470"><Phone/><small>PHONE</small><strong>{profile.phone}</strong><ArrowUpRight/></a><a className="portfolio-contact-whatsapp" href="https://wa.me/919405635470" target="_blank" rel="noreferrer"><span className="portfolio-social-mark">WA</span><small>WHATSAPP</small><strong>Message me directly</strong><ArrowUpRight/></a>{socialLinks.map(link => <a href={link.href} key={link.label} target="_blank" rel="noreferrer"><span className="portfolio-social-mark" aria-hidden="true">{link.label.includes("GitHub") ? "GH" : link.label === "LinkedIn" ? "in" : link.label === "Instagram" ? "IG" : link.label === "Google Skills" ? "G" : link.label === "AWS Builder" ? "AWS" : link.label === "Kaggle" ? "K" : link.label === "Portfolio" ? "AK" : "X"}</span><small>{link.label.toUpperCase()}</small><strong>{link.handle}</strong><ArrowUpRight/></a>)}</div><section className="portfolio-cofounder"><div className="portfolio-cofounder-image"><Image src="/images/cofounder-handshake.jpg" alt="A historic handshake representing trust between potential co-founders." fill sizes="(max-width: 700px) 100vw, 38vw"/></div><div><small>BUILD SOMETHING TOGETHER</small><h2>Looking for a technical co-founder?</h2><p>Have a startup idea, SaaS product or small business you want to build? Tell me what you’re working on and where you need a partner.</p><a href="https://wa.me/919405635470?text=Hi%20Ayush%2C%20I%27m%20looking%20for%20a%20technical%20co-founder%20or%20product%20partner.%20Can%20we%20talk%3F" target="_blank" rel="noreferrer">MESSAGE ME ON WHATSAPP <b>+91 9405635470</b><ArrowUpRight size={15}/></a></div></section></>}
      </div></div>}
    </section>
    <footer className="portfolio-site-footer">
      <span>© {new Date().getFullYear()} AYUSH KORDE · ALL RIGHTS RESERVED</span>
      <span>SCROLL TO EXPLORE THIS PAGE</span>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Full reload resets the intro portal and its animation. */}
      <a href="/">BACK TO INTRO <ArrowUpRight size={12}/></a>
    </footer>
  </main>;
}
