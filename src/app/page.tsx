"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Bell, BookOpen, CalendarDays, Check, ChevronDown,
  Compass, GraduationCap, Menu, MessageCircle, Moon, Search, ShieldCheck,
  Sparkles, Sun, Users, X, Zap, BriefcaseBusiness, Heart, MapPin
} from "lucide-react";

const events = [
  { day: "18", month: "JAN", type: "CAREER", title: "Future Forward: Career & Skills Summit", place: "Innovation Auditorium", time: "10:00 AM – 4:00 PM", color: "blue" },
  { day: "22", month: "JAN", type: "COMMUNITY", title: "Design Thinking Student Meetup", place: "Creative Lab, Block B", time: "2:30 PM – 5:00 PM", color: "violet" },
  { day: "26", month: "JAN", type: "TECHNOLOGY", title: "Build Night: From Idea to Prototype", place: "Engineering Hub", time: "6:00 PM – 9:00 PM", color: "mint" },
];

const communities = [
  { initials: "GD", name: "Gono Developers", category: "Technology · 1.2k members", tone: "indigo", members: "1.2k" },
  { initials: "DS", name: "Design Society", category: "Creative · 860 members", tone: "orange", members: "860" },
  { initials: "EB", name: "Entrepreneurs' Circle", category: "Business · 740 members", tone: "green", members: "740" },
];

const features = [
  { icon: Users, title: "Find your people", text: "Meet students who share your interests, ambitions and curiosity.", tint: "blue" },
  { icon: CalendarDays, title: "Make campus count", text: "Discover events, workshops and experiences worth showing up for.", tint: "violet" },
  { icon: BriefcaseBusiness, title: "Move your future forward", text: "Find internships, opportunities and practical career resources.", tint: "amber" },
  { icon: BookOpen, title: "Learn beyond lectures", text: "Exchange knowledge, useful resources and ideas with your campus.", tint: "mint" },
];

function Brand() {
  return <a href="#" className="brand" aria-label="Campus Connect home"><span className="brand-mark"><span/><span/><span/><span/></span><span>campus<span className="brand-light">connect</span></span></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [activeTab, setActiveTab] = useState("All activity");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes("@")) setJoined(true);
  };

  return (
    <main className={dark ? "site dark" : "site"}>
      <div className="announcement"><Sparkles size={14}/> <span>One campus. Countless ways to connect.</span><a href="#communities">Explore the community <ArrowUpRight size={13}/></a></div>
      <header className="nav-wrap">
        <nav className="nav container">
          <Brand/>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#discover" onClick={() => setMenuOpen(false)}>Discover</a>
            <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
            <a href="#communities" onClick={() => setMenuOpen(false)}>Communities</a>
            <a href="#opportunities" onClick={() => setMenuOpen(false)}>Opportunities</a>
          </div>
          <div className="nav-actions">
            <button className="icon-btn theme-btn" onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
            <a className="login-link" href="/login">Log in</a>
            <a className="btn btn-primary nav-cta" href="/signup">Join Campus <ArrowRight size={16}/></a>
            <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </nav>
      </header>

      <section className="hero container" id="discover">
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="eyebrow"><span className="pulse"/> THE CAMPUS, CONNECTED <span className="eyebrow-line"/></motion.div>
          <motion.h1 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.08}}>Your campus.<br/>Your community.<br/><span>Your next chapter.</span></motion.h1>
          <motion.p initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.18}}>The people, ideas and opportunities that make university unforgettable — all in one place.</motion.p>
          <motion.div className="hero-buttons" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.28}}>
            <a href="/signup" className="btn btn-primary btn-large">Get started <ArrowRight size={18}/></a>
            <a href="#communities" className="btn btn-secondary btn-large"><Compass size={17}/> Explore campus</a>
          </motion.div>
          <div className="social-proof"><div className="avatar-stack"><span>AR</span><span>MK</span><span>ST</span><span>+</span></div><div><div className="stars">★★★★★</div><p><strong>A better campus experience</strong><br/>starts with being connected.</p></div></div>
        </div>

        <motion.div className="hero-visual" initial={{opacity:0,scale:.96,y:16}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.8,delay:.15}}>
          <div className="visual-glow"/>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="dashboard-window">
            <div className="dash-top"><div className="dash-brand"><span className="mini-mark">c.</span> campus connect</div><div className="dash-top-right"><Search size={14}/><Bell size={14}/><span className="mini-avatar">TN</span></div></div>
            <div className="dash-body">
              <div className="dash-greeting"><div><small>MONDAY, JANUARY 12</small><h3>Good morning, Taylor <span>✦</span></h3><p>Your campus is buzzing today.</p></div><div className="weather-pill">☀️ <span>Campus vibes</span></div></div>
              <div className="dash-stats"><div><span>COMMUNITY</span><strong>12 <small>new updates</small></strong></div><div><span>YOUR NETWORK</span><strong>248 <small>connections</small></strong></div></div>
              <div className="dash-section-head"><strong>Happening around you</strong><span>View all <ArrowUpRight size={12}/></span></div>
              <div className="dash-event"><div className="event-date"><b>18</b><small>JAN</small></div><div><b>Future Forward Summit</b><small><MapPin size={11}/> Innovation Auditorium</small></div><span className="event-tag">CAREER</span></div>
              <div className="dash-event"><div className="event-date purple"><b>22</b><small>JAN</small></div><div><b>Design Thinking Meetup</b><small><MapPin size={11}/> Creative Lab</small></div><span className="event-tag violet-tag">MEETUP</span></div>
              <div className="dash-bottom"><div className="online-avatars"><i>JM</i><i>AK</i><i>RS</i><i>+8</i></div><span><b>12 students</b> are active now</span><span className="green-dot"/></div>
            </div>
          </div>
          <div className="float-card float-top"><span className="float-icon"><Users size={17}/></span><div><b>Find your circle</b><small>People who get you.</small></div><span className="float-arrow"><ArrowUpRight size={15}/></span></div>
          <div className="float-card float-bottom"><span className="float-icon purple-icon"><Zap size={17}/></span><div><b>Opportunity unlocked</b><small>3 new matches for you</small></div><span className="notification-dot"/></div>
          <div className="visual-caption"><span className="caption-line"/> A LITTLE MORE CONNECTED, EVERY DAY.</div>
        </motion.div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><span>MADE FOR EVERY PART OF THE CAMPUS JOURNEY</span><div><span><GraduationCap/> Student life</span><span><Users/> Communities</span><span><CalendarDays/> Campus events</span><span><BriefcaseBusiness/> Career growth</span></div></div></section>

      <section className="section container" id="discover-more">
        <div className="section-heading"><div><div className="eyebrow">MORE THAN A PLATFORM</div><h2>Everything campus life<br/><span>should feel like.</span></h2></div><p>University is bigger than a classroom. Campus Connect brings the whole experience together, so you can spend less time searching and more time making it count.</p></div>
        <div className="feature-grid">{features.map((f,i)=><motion.article className="feature-card" key={f.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{delay:i*.07}}><div className={`feature-icon ${f.tint}`}><f.icon size={21}/></div><span className="feature-number">0{i+1}</span><h3>{f.title}</h3><p>{f.text}</p><a href="#communities" aria-label={`Explore ${f.title}`}><ArrowUpRight size={18}/></a></motion.article>)}</div>
      </section>

      <section className="events-section" id="events"><div className="container">
        <div className="section-heading events-heading"><div><div className="eyebrow">DON'T JUST HEAR ABOUT IT</div><h2>Good things happen<br/><span>when you show up.</span></h2></div><a href="/events" className="text-link">Explore all events <ArrowUpRight size={17}/></a></div>
        <div className="events-grid">{events.map((event,i)=><motion.a href="/events" className="event-card" key={event.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className={`event-card-date ${event.color}`}><b>{event.day}</b><span>{event.month}</span></div><div className="event-card-content"><span className={`event-category ${event.color}`}>{event.type}</span><h3>{event.title}</h3><p><MapPin size={14}/>{event.place}</p><p><CalendarDays size={14}/>{event.time}</p></div><span className="round-arrow"><ArrowUpRight size={18}/></span></motion.a>)}</div>
      </div></section>

      <section className="section container communities-section" id="communities"><div className="section-heading"><div><div className="eyebrow">YOUR PEOPLE ARE OUT THERE</div><h2>Find your <span>kind of crowd.</span></h2></div><p>From late-night builders to big-picture thinkers, find a community that makes your campus feel a little more like yours.</p></div>
        <div className="community-grid">{communities.map((c,i)=><motion.a href="/clubs" className="community-card" key={c.name} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className={`community-art ${c.tone}`}><div className="community-symbol">{c.initials}</div><span className="community-spark">✳</span><span className="community-count"><Users size={13}/>{c.members}</span></div><div className="community-info"><div><h3>{c.name}</h3><p>{c.category}</p></div><span className="community-arrow"><ArrowUpRight size={17}/></span></div></motion.a>)}</div>
        <div className="center-link"><a href="/clubs" className="btn btn-secondary">Discover all communities <ArrowRight size={16}/></a></div>
      </section>

      <section className="opportunity-section" id="opportunities"><div className="container opportunity-wrap"><div className="opportunity-copy"><div className="eyebrow light-eyebrow">YOUR NEXT MOVE STARTS HERE</div><h2>Big plans?<br/><span>Let's get you there.</span></h2><p>Explore internships, workshops and career opportunities shared by people who want to see you grow.</p><a href="/opportunities" className="btn btn-white">Explore opportunities <ArrowUpRight size={17}/></a></div><div className="opportunity-visual"><div className="opportunity-card"><div className="op-card-top"><span className="op-icon"><BriefcaseBusiness size={18}/></span><span className="op-match">92% MATCH</span></div><small>INTERNSHIP · PRODUCT</small><h3>Product Design Intern</h3><p>Northstar Labs · Hybrid</p><div className="op-tags"><span>Design</span><span>Product</span><span>Paid</span></div><div className="op-card-foot"><span><span className="green-dot"/> New opportunity</span><ArrowUpRight size={17}/></div></div><div className="opportunity-note"><Sparkles size={15}/> Your next chapter is closer than you think.</div></div></div></section>

      <section className="stats-section container"><div className="stats-intro"><div className="eyebrow">ONE CAMPUS. MANY POSSIBILITIES.</div><h2>Small connections.<br/><span>Big impact.</span></h2></div><div className="stats-grid"><div><strong>2.4k<span>+</span></strong><p>Students connected</p></div><div><strong>48</strong><p>Active communities</p></div><div><strong>120<span>+</span></strong><p>Events every year</p></div><div><strong>300<span>+</span></strong><p>Career opportunities</p></div></div><p className="stats-note">Illustrative platform preview figures — replace with live data after Supabase integration.</p></section>

      <section className="newsletter-section"><div className="container newsletter-wrap"><div><div className="eyebrow">A GOOD THING TO BE PART OF</div><h2>Campus life, in the loop.</h2><p>Get the highlights, opportunities and events worth knowing about.</p></div><form onSubmit={submit} className="newsletter-form">{joined ? <div className="success-message"><Check size={18}/> You're on the list. See you around campus!</div> : <><label htmlFor="email" className="sr-only">Your university email</label><input id="email" type="email" required placeholder="Your university email" value={email} onChange={e=>setEmail(e.target.value)}/><button type="submit" className="btn btn-primary">Stay in the loop <ArrowRight size={16}/></button></>}</form></div></section>

      <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Brand/><p>Making campus feel a little more connected, one conversation at a time.</p><div className="social-links"><a href="https://www.linkedin.com" aria-label="LinkedIn">in</a><a href="https://www.instagram.com" aria-label="Instagram">ig</a><a href="https://www.facebook.com" aria-label="Facebook">f</a></div></div><div className="footer-col"><b>Explore</b><a href="#events">Events</a><a href="#communities">Communities</a><a href="/opportunities">Opportunities</a><a href="/announcements">Announcements</a></div><div className="footer-col"><b>Campus Connect</b><a href="/about">About us</a><a href="/guidelines">Community guidelines</a><a href="/help">Help centre</a><a href="/contact">Contact</a></div><div className="footer-col"><b>Your account</b><a href="/signup">Create account</a><a href="/login">Log in</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div></div><div className="footer-bottom"><span>© 2026 Campus Connect. Made for campus life.</span><span><ShieldCheck size={14}/> Built around community.</span></div></div></footer>
    </main>
  );
}
