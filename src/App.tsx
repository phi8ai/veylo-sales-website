import { useState, type FormEvent, type CSSProperties } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Footprints,
  Heart, LockKeyhole, Menu, Sparkles, Timer, Trophy, Users, X, Zap,
} from 'lucide-react';
import './prelaunch.css';

const env = (import.meta as any).env ?? {};
const supabaseUrl = env.VITE_SUPABASE_URL ?? '';
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY ?? '';
const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const features = [
  { icon: Footprints, number: '01', title: 'Move with purpose', description: 'Record runs, map routes and keep your activity history in one place.' },
  { icon: Timer, number: '02', title: 'Protect your focus', description: 'Pomodoro, custom countdowns, stopwatch and daily focus goals.' },
  { icon: Zap, number: '03', title: 'Build better habits', description: 'Set daily tasks, build routines and see the consistency behind your progress.' },
  { icon: Users, number: '04', title: 'Grow together', description: 'Create your profile, find friends by username, share posts and compare progress.' },
  { icon: Trophy, number: '05', title: 'Take on challenges', description: 'Join 3, 7, 14 or 30-day challenges and track every daily check-in.' },
  { icon: Sparkles, number: '06', title: 'Understand your growth', description: 'A dedicated Growth journey that turns your milestones and reflections into a bigger picture.' },
];

const growthFeatures = [
  { n: '01', title: 'Old Self', copy: 'Keep a starting snapshot of the habits, focus and movement you want to build on.' },
  { n: '02', title: 'Turning Points', copy: 'Mark the moments, decisions and milestones that changed your direction.' },
  { n: '03', title: 'Reflections', copy: 'Write private reflections and notice what each chapter is teaching you.' },
  { n: '04', title: 'New Self', copy: 'See how your current progress compares with the person who started.' },
  { n: '05', title: 'Time Capsule', copy: 'Leave a note for later and choose when it unlocks: 7, 30, 90 or 365 days.' },
  { n: '06', title: 'Unsent Letter', copy: 'Write the words you want to keep — for your future self, past self or someone important.' },
  { n: '07', title: 'The Evolution', copy: 'A living motion graphic that gradually changes as your journey gains new milestones.' },
];

const faqs = [
  ['Is VEYLO available to download right now?', 'Not during this pre-launch campaign. The download and checkout buttons are intentionally disabled until launch.'],
  ['Does reserving a spot cost anything?', 'No. This is only a request to receive a launch notification. No payment is collected and no purchase is made.'],
  ['How will I know when VEYLO launches?', 'Use an email address you can access and opt in to the launch update. We will use it to send the VEYLO launch announcement.'],
  ['What happens to my email address?', 'It is stored in the VEYLO pre-order list and is not shown publicly. The form only asks for your email and permission to send the launch update.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const submitPreorder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !consent) return;
    if (!supabase) {
      setStatus('error');
      setMessage('Pre-orders are temporarily unavailable. Please try again soon.');
      return;
    }
    setStatus('sending');
    setMessage('');
    try {
      const { data, error } = await supabase.functions.invoke('preorder-signup', {
        body: { email: email.trim().toLowerCase(), consent: true, website: honeypot },
      });
      if (error || data?.ok !== true) {
        throw new Error(data?.message || error?.message || 'We could not save your spot.');
      }
      setStatus('success');
      setMessage(data.message || 'You are on the VEYLO launch list.');
      setEmail('');
      setConsent(false);
    } catch {
      setStatus('error');
      setMessage('We could not save your spot right now. Please check your connection and try again.');
    }
  };

  return (
    <main className="prelaunch">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <header className="pl-header">
        <a className="pl-brand" href="#top" aria-label="VEYLO home">
          <span className="pl-mark">V</span><span>VEYLO</span>
        </a>
        <nav className={menuOpen ? 'pl-nav is-open' : 'pl-nav'} aria-label="Main navigation">
          <button onClick={() => goTo('features')}>Features</button>
          <button onClick={() => goTo('growth')}>Growth journey</button>
          <button onClick={() => goTo('walkthrough')}>Walkthrough</button>
          <button onClick={() => goTo('faq')}>FAQ</button>
        </nav>
        <button className="pl-nav-cta" onClick={() => goTo('preorder')}>Reserve your spot <ArrowUpRight size={16} /></button>
        <button className="pl-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(v => !v)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="pl-hero" id="top">
        <div className="pl-hero-copy">
          <div className="pl-eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Become better.<br /><em>Every day.</em></h1>
          <p className="pl-lede">One place for movement, focus, habits and the small decisions that move you forward.</p>
          <div className="pl-hero-actions">
            <button className="pl-button pl-button-primary" onClick={() => goTo('preorder')}>Reserve your launch spot <ArrowRight size={18} /></button>
            <button className="pl-button pl-button-quiet" onClick={() => goTo('features')}>Explore VEYLO <ArrowDown size={16} /></button>
          </div>
          <div className="pl-proof"><span><Check size={15} /> Free to reserve</span><i /><span><LockKeyhole size={14} /> No payment now</span></div>
        </div>
        <div className="pl-hero-art" aria-label="Abstract VEYLO motion graphic">
          <div className="pl-orbit orbit-one" /><div className="pl-orbit orbit-two" /><div className="pl-orbit orbit-three" />
          <div className="pl-core"><span>V</span></div>
          <div className="pl-float-card float-top"><small>YOUR PACE</small><b>ONE DAY AT A TIME</b><span className="mini-bars"><i /><i /><i /><i /><i /><i /></span></div>
          <div className="pl-float-card float-bottom"><span className="pulse-dot" /> <span><small>THE PROCESS</small><b>IN MOTION</b></span></div>
          <div className="pl-art-caption">MOVE · FOCUS · GROW</div>
        </div>
      </section>

      <section className="pl-marquee" aria-label="VEYLO values">
        <div>MOVE WITH INTENTION <b>✳</b> MAKE TIME COUNT <b>✳</b> BUILD YOUR MOMENTUM <b>✳</b> BECOME BETTER, EVERY DAY <b>✳</b></div>
      </section>

      <section className="pl-section" id="features">
        <div className="pl-section-heading">
          <div><div className="pl-eyebrow">ONE CONNECTED SYSTEM</div><h2>Progress, without<br /><em>the scattered pieces.</em></h2></div>
          <p>Fitness, focus and personal growth belong in the same picture. VEYLO brings the everyday systems together.</p>
        </div>
        <div className="pl-feature-grid">
          {features.map(({ icon: Icon, number, title, description }) => (
            <article className="pl-feature-card" key={number}>
              <div className="pl-card-top"><span>{number}</span><Icon size={21} strokeWidth={1.7} /></div>
              <div className={"pl-feature-motion motion-" + number} aria-hidden="true">
                {number === '01' && <><div className="route-track"><i /><i /><i /></div><span className="route-runner">●</span><span className="route-pin">⌖</span></>}
                {number === '02' && <><div className="focus-orbit"><i /><i /></div><div className="focus-core">FOCUS</div><div className="focus-bars"><i /><i /><i /><i /></div></>}
                {number === '03' && <><div className="habit-stack"><i /><i /><i /></div><div className="habit-check">✓</div><span className="habit-spark">✦</span></>}
                {number === '04' && <><div className="social-orbit"><i /><i /><i /></div><div className="social-person person-a">●</div><div className="social-person person-b">●</div><div className="social-person person-c">●</div></>}
                {number === '05' && <><div className="challenge-bars"><i /><i /><i /><i /><i /><i /></div><div className="challenge-medal">★</div><span className="challenge-streak">DAY 07</span></>}
                {number === '06' && <><div className="mini-growth-orbit orbit-a" /><div className="mini-growth-orbit orbit-b" /><div className="mini-growth-core">V</div><i className="mini-growth-node node-a" /><i className="mini-growth-node node-b" /><i className="mini-growth-node node-c" /></>}
              </div>
              <h3>{title}</h3><p>{description}</p><div className="pl-card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="pl-growth" id="growth">
        <div className="pl-growth-intro">
          <div className="pl-eyebrow">THE PERSON YOU'RE BECOMING</div>
          <h2>Everything moves<br /><em>towards you.</em></h2>
          <p>Seven parts of your journey orbit one destination: the future version of yourself. Explore the memories, decisions and milestones that shape that evolution.</p>
          <div className="pl-growth-note"><span className="pulse-dot" /> YOUR STORY. YOUR ORBIT. YOUR EVOLUTION.</div>
        </div>
        <div className="growth-universe" role="img" aria-label="An animated solar system with Future You at the centre and seven orbiting VEYLO growth features: Old Self, Turning Points, Reflections, New Self, Time Capsule, Unsent Letter and The Evolution.">
          <div className="growth-nebula nebula-one" />
          <div className="growth-nebula nebula-two" />
          <div className="growth-orbit-ring orbit-ring-one" />
          <div className="growth-orbit-ring orbit-ring-two" />
          <div className="growth-orbit-ring orbit-ring-three" />
          <div className="growth-sun">
            <span className="growth-sun-halo" />
            <span className="growth-sun-core">V</span>
            <span className="growth-sun-caption">FUTURE YOU</span>
            <span className="growth-sun-subtitle">THE NEXT VERSION</span>
          </div>
          {growthFeatures.map((item, index) => (
            <div
              className="growth-orbiting"
              key={item.n}
              style={{ '--angle': `${index * (360 / growthFeatures.length)}deg` } as CSSProperties}
            >
              <article className="growth-planet-card" title={item.copy}>
                <span className="growth-planet-number">{item.n}</span>
                <span className="growth-planet-dot" />
                <span className="growth-planet-title">{item.title}</span>
              </article>
            </div>
          ))}
          <div className="growth-universe-caption">SEVEN CHAPTERS · ONE EVOLUTION</div>
        </div>
      </section>

      <section className="pl-walkthrough" id="walkthrough">
        <div className="pl-section-heading">
          <div><div className="pl-eyebrow">TAKE A CLOSER LOOK</div><h2>See VEYLO<br /><em>in motion.</em></h2></div>
          <p>A short walkthrough of the app experience, including the Friends and Profile screens.</p>
        </div>
        <div className="pl-video-frame">
          <div className="pl-video-top"><span><i /> VEYLO / FEATURE FILM</span><span>45 SECONDS</span></div>
          <video controls playsInline preload="metadata" aria-label="45-second VEYLO feature walkthrough with voice-over">
            <source src="https://media.base44.com/videos/public/6b146ecc8d3d1a4bd11ee095/3249889c1ec61b9e05481dfd8e6cc087_VEYLO-feature-walkthrough-web.mp4#t=0,45" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <div className="pl-video-bottom"><span>FRIENDS · PROFILE · PRIVACY</span><span>VEYLO — BECOME BETTER, EVERY DAY.</span></div>
        </div>
      </section>

      <section className="pl-preorder" id="preorder">
        <div className="pl-preorder-glow" />
        <div className="pl-preorder-copy">
          <div className="pl-eyebrow">THE NEXT CHAPTER IS ALMOST HERE</div>
          <h2>Be there<br />from <em>day one.</em></h2>
          <p>Reserve your launch spot with your email. We’ll send an update when VEYLO is ready.</p>
          <div className="pl-no-payment"><LockKeyhole size={16} /> No payment. No download yet. Just a launch update.</div>
        </div>
        <form className="pl-form" onSubmit={submitPreorder}>
          <div className="pl-form-kicker">EARLY ACCESS NOTIFICATION</div>
          <label htmlFor="preorder-email">Your email address</label>
          <input
            id="preorder-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@gmail.com"
            value={email}
            onChange={event => setEmail(event.target.value)}
            maxLength={254}
            required
          />
          <div className="pl-honeypot" aria-hidden="true">
            <label htmlFor="website-field">Leave this field empty</label>
            <input id="website-field" tabIndex={-1} autoComplete="off" value={honeypot} onChange={event => setHoneypot(event.target.value)} />
          </div>
          <label className="pl-consent">
            <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} required />
            <span>I agree to receive one email when VEYLO launches.</span>
          </label>
          <button className="pl-button pl-button-primary pl-submit" type="submit" disabled={status === 'sending' || !consent}>
            {status === 'sending' ? 'Saving your spot…' : 'Reserve my spot'} <ArrowRight size={18} />
          </button>
          {message && <p className={status === 'success' ? 'pl-form-message success' : 'pl-form-message error'} role="status">{message}</p>}
          <p className="pl-form-footnote">Your email is kept private and is only used for the VEYLO launch update.</p>
        </form>
      </section>

      <section className="pl-faq" id="faq">
        <div className="pl-faq-title"><div className="pl-eyebrow">GOOD TO KNOW</div><h2>Questions,<br /><em>answered.</em></h2></div>
        <div className="pl-faq-list">
          {faqs.map(([question, answer], index) => (
            <details className="pl-faq-item" key={question} open={index === 0}>
              <summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="pl-footer">
        <div className="pl-footer-top">
          <a className="pl-brand" href="#top"><span className="pl-mark">V</span><span>VEYLO</span></a>
          <span>Become better, every day.</span>
          <button onClick={() => goTo('top')}>BACK TO TOP ↑</button>
        </div>
        <div className="pl-footer-bottom">
          <span>© {new Date().getFullYear()} VEYLO. Keep moving forward.</span>
          <a href="mailto:v2eylo1@gmail.com">Customer care: v2eylo1@gmail.com</a>
          <span>Movement · Focus · Growth</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
