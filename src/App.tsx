import { useEffect, useMemo, useState } from 'react';
import 'gsap';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  Footprints,
  Gauge,
  LockKeyhole,
  Menu,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react';

const webAppUrl = 'https://veylo-main-app.ch4inmay.workers.dev';
const supabaseUrl = 'https://fgbmzuxiecrmhysngrla.supabase.co';
const supabaseAnonKey = 'sb_publishable_6niEh_k_4uApH7GkSNw9hw_4G91DAIa';
const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const faqs = [
  [
    'What do I get for ₹99?',
    '₹99 is the planned one-time purchase for VEYLO Android app access. Your access is tied to your VEYLO account, not simply to possession of the APK file.',
  ],
  [
    'Can I share the APK with friends?',
    'The APK file itself can be copied, so no website can promise that it is impossible to share. VEYLO is designed to check account entitlement before unlocking paid app access. A copied file alone should not grant access to another account.',
  ],
  [
    'How do I get the app after paying?',
    'Sign in with the same Google account you use in VEYLO, complete the secure checkout, and access the download from your account once the payment is verified.',
  ],
  [
    'Do I need a VEYLO account?',
    'Yes. Your account connects your purchase, app access and progress. Use the same Google sign-in on the website and in the Android app.',
  ],
  [
    'What happens if my payment succeeds but access does not appear?',
    'Your purchase should be verified by the payment provider’s server notification before access is granted. If there is a delay, return to your account and refresh the purchase status.',
  ],
  [
    'Is my running activity public?',
    'No. Running activity should be private by default. You choose what to share with friends and what appears on your profile.',
  ],
];

const features = [
  {
    icon: Footprints,
    title: 'Run with purpose',
    desc: 'Track real routes, distance, pace and activity history with GPS.',
  },
  {
    icon: Timer,
    title: 'Find your focus',
    desc: 'Pomodoro, custom timer and stopwatch in one focus system.',
  },
  {
    icon: Zap,
    title: 'Build better habits',
    desc: 'Create routines, check in consistently and see your progress.',
  },
  {
    icon: Gauge,
    title: 'Understand your growth',
    desc: 'Turn your activity into useful trends, frequency and progress insights.',
  },
  {
    icon: Users,
    title: 'Grow together',
    desc: 'Connect with friends, compare progress and focus alongside others.',
  },
  {
    icon: Trophy,
    title: 'Take on challenges',
    desc: 'Create or join challenges and earn profile badges when you complete them.',
  },
];

function LaunchVisual() {
  return (
    <div className="launch-visual" aria-hidden="true">
      <div className="visual-grain" />
      <div className="visual-grid" />
      <div className="visual-glow glow-left" />
      <div className="visual-glow glow-right" />
      <div className="visual-orb orb-large"><span /></div>
      <div className="visual-orb orb-small"><span /></div>
      <div className="visual-ribbon ribbon-one" />
      <div className="visual-ribbon ribbon-two" />
      <div className="visual-ring ring-one" />
      <div className="visual-ring ring-two" />
      <div className="visual-crosshair crosshair-one" />
      <div className="visual-crosshair crosshair-two" />
      <div className="visual-spark spark-one" />
      <div className="visual-spark spark-two" />
      <div className="visual-spark spark-three" />
      <div className="visual-spark spark-four" />
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [user, setUser] = useState<any>(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [entitled, setEntitled] = useState(false);
  const configured = Boolean(supabase);
  const isAdmin = Boolean(
    user?.email_confirmed_at &&
    user?.email?.toLowerCase() === 'ch4inmay@gmail.com'
  );

  useEffect(() => {
    if (!supabase) return;
    supabase.auth
      .getSession()
      .then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_event, session) =>
      setUser(session?.user ?? null)
    );
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    import('gsap').then(async ({ gsap }) => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        gsap.fromTo('.hero-copy > *', { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.hero', start: 'top 78%' }
        });
        gsap.fromTo('.hero-art', { y: 35, rotateY: -8, opacity: 0 }, {
          y: 0, rotateY: 0, opacity: 1, duration: 1.3, ease: 'power3.out',
          scrollTrigger: { trigger: '.hero', start: 'top 75%' }
        });
        gsap.to('.visual-orb.orb-large', {
          y: 190, x: -90, rotate: 24, scale: 0.78, ease: 'none',
          scrollTrigger: { trigger: 'main', start: 'top top', end: '+=1200', scrub: 1 }
        });
        gsap.to('.visual-ribbon.ribbon-one', {
          y: -150, rotate: 18, x: 80, ease: 'none',
          scrollTrigger: { trigger: 'main', start: 'top top', end: '+=1200', scrub: 1 }
        });
        gsap.to('.visual-ring.ring-two', {
          rotate: 95, scale: 1.18, ease: 'none',
          scrollTrigger: { trigger: 'main', start: 'top top', end: '+=1200', scrub: 1.2 }
        });
        gsap.utils.toArray<HTMLElement>('.section-heading, .experience-copy, .faq-intro').forEach((el) => {
          gsap.fromTo(el, { y: 55, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 82%', once: true }
          });
        });
        gsap.utils.toArray<HTMLElement>('.feature-card').forEach((el, index) => {
          gsap.fromTo(el, { y: 75, rotateX: 8, opacity: 0 }, {
            y: 0, rotateX: 0, opacity: 1, duration: 0.85,
            delay: (index % 3) * 0.08, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true }
          });
        });
        gsap.fromTo('.video-frame', { clipPath: 'inset(12% 12% 12% 12% round 28px)', scale: 0.94, opacity: 0.5 }, {
          clipPath: 'inset(0% 0% 0% 0% round 22px)', scale: 1, opacity: 1,
          ease: 'power2.out', scrollTrigger: { trigger: '.experience', start: 'top 70%', end: 'center center', scrub: 1 }
        });
        gsap.fromTo('.pricing-panel', { y: 65, scale: 0.96, opacity: 0 }, {
          y: 0, scale: 1, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.pricing', start: 'top 75%', once: true }
        });
        gsap.utils.toArray<HTMLElement>('.faq-item').forEach((el, index) => {
          gsap.fromTo(el, { x: 35, opacity: 0 }, {
            x: 0, opacity: 1, duration: 0.65, delay: index * 0.06,
            ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true }
          });
        });
      });
      cleanup = () => context.revert();
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const signIn = async () => {
    if (!supabase) {
      setNotice(
        'Google sign-in is being connected. The Supabase project URL and public anon key still need to be configured.'
      );
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (error) setNotice(error.message);
    setBusy(false);
  };

  const buy = async () => {
    if (!supabase) {
      setNotice(
        'Checkout is not active yet. Supabase configuration and the verified payment checkout function must be connected before accepting payments.'
      );
      return;
    }
    if (!user) {
      setNotice(
        'Sign in with Google first. Your purchase will be linked to your VEYLO account.'
      );
      await signIn();
      return;
    }
    setBusy(true);
    const { data, error } = await supabase.functions.invoke('create-checkout', {
      body: { product: 'veylo-android-access', amount_paise: 9900 },
    });
    if (error || !data?.checkout_url) {
      setNotice(
        'Secure checkout is not configured yet. No payment has been taken. Please try again after checkout setup is complete.'
      );
    } else {
      window.location.assign(data.checkout_url);
    }
    setBusy(false);
  };

  const checkAccess = async () => {
    if (!supabase || !user) return;
    setBusy(true);
    const { data, error } = await supabase.functions.invoke('get-app-access');
    if (!error && data?.entitled === true && data?.download_url) {
      setEntitled(true);
      window.location.assign(data.download_url);
    } else {
      setEntitled(false);
      setNotice(
        'No verified app access was found for this account yet. If you just paid, allow the payment confirmation to finish and check again.'
      );
    }
    setBusy(false);
  };

  const signOut = async () => {
    await supabase?.auth.signOut();
    setEntitled(false);
  };

  return (
    <main>
      <LaunchVisual />
      <header className="topbar">
        <button
          className="brand"
          onClick={() => scrollTo('top')}
          aria-label="VEYLO home"
        >
          <span className="brand-mark">V</span>
          <span>VEYLO</span>
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <button onClick={() => scrollTo('free-web')}>Free web</button>
          <button onClick={() => scrollTo('features')}>Features</button>
          <button onClick={() => scrollTo('get-veylo')}>Android APK</button>
          <button onClick={() => scrollTo('faq')}>FAQ</button>
          {isAdmin && (
            <button className="admin-nav-link" onClick={() => scrollTo('admin')}>
              Admin <ShieldCheck size={14} />
            </button>
          )}
        </nav>
        <div className="nav-actions">
          {user ? (
            <div className="signed-in-actions">
              <span className="account-pill"><span className="online-dot" /> {user.email}</span>
              <button className="signin" onClick={signOut}>Sign out</button>
            </div>
          ) : (
            <button className="signin google-signin" onClick={signIn} disabled={busy}>
              <span className="google-g" aria-hidden="true">G</span>
              {busy ? 'Connecting…' : 'Continue with Google'}
            </button>
          )}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> YOUR NEXT CHAPTER STARTS HERE
          </div>
          <h1>
            Become better.
            <br />
            <em>Every day.</em>
          </h1>
          <p className="hero-sub">
            One place for movement, focus and the habits that move you forward.
          </p>
          <div className="hero-actions">
            <button className="play-btn hero-explore-btn" onClick={() => scrollTo('features')}>
              <span className="play-icon"><Compass size={22} /></span>
              Explore what moves you <ArrowDown size={16} />
            </button>
            <a className="hero-app-link" href={webAppUrl} target="_blank" rel="noreferrer">
              <span className="play-icon"><ArrowUpRight size={20} /></span>
              Open VEYLO app
            </a>
          </div>
          <div className="hero-proof">
            <span>
              <ShieldCheck size={15} /> Account-linked access
            </span>
            <i />{' '}
            <span>
              <LockKeyhole size={14} /> Secure verification
            </span>
          </div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="phone-shadow" />
          <div className="phone">
            <div className="phone-island" />
            <div className="phone-top">
              <span>VEYLO</span>
              <span className="phone-status">● ● ●</span>
            </div>
            <div className="phone-greeting">
              Good evening<span>Your growth, in motion.</span>
            </div>
            <div className="phone-card focus-card">
              <div className="phone-label">TODAY'S FOCUS</div>
              <div className="phone-value">1h 42m</div>
              <div className="mini-progress">
                <i />
              </div>
              <div className="phone-muted">A little progress adds up.</div>
            </div>
            <div className="phone-stats">
              <div>
                <span>RUN</span>
                <b>4.8 km</b>
              </div>
              <div>
                <span>HABITS</span>
                <b>5 / 6</b>
              </div>
            </div>
            <div className="phone-bottom">
              <span>⌂</span>
              <span>◉</span>
              <span className="active">◌</span>
              <span>▥</span>
              <span>◎</span>
            </div>
          </div>
          <div className="float-chip chip-top">
            <span className="chip-icon">
              <Footprints size={17} />
            </span>
            <span>
              <b>Move with purpose</b>
              <small>Every step counts</small>
            </span>
          </div>
          <div className="float-chip chip-bottom">
            <span className="chip-icon violet">
              <Timer size={17} />
            </span>
            <span>
              <b>Find your focus</b>
              <small>One session at a time</small>
            </span>
          </div>
        </div>
        <button className="scroll-cue" onClick={() => scrollTo('features')}>
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </button>
      </section>

      <section className="ticker">
        <div className="ticker-track">
          {[
            'MOVE WITH PURPOSE',
            'BUILD YOUR ROUTINE',
            'FOCUS DEEPER',
            'GROW TOGETHER',
            'MOVE WITH PURPOSE',
            'BUILD YOUR ROUTINE',
            'FOCUS DEEPER',
            'GROW TOGETHER',
          ].map((t, i) => (
            <span key={i}>
              {t}
              <b>✳</b>
            </span>
          ))}
        </div>
      </section>

      <section className="features section-wrap" id="features">
        <div className="section-heading">
          <div className="eyebrow">THE VEYLO SYSTEM</div>
          <h2>
            Everything that moves
            <br />
            you <em>forward.</em>
          </h2>
          <p>
            More than a tracker. A connected space for the person you're
            becoming.
          </p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <article
              className="feature-card"
              key={title}
              style={{ '--delay': i * 90 + 'ms' } as React.CSSProperties}
            >
              <div className="feature-icon">
                <Icon size={21} strokeWidth={1.7} />
              </div>
              <div className="feature-index">0{i + 1}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="feature-arrow">
                <ArrowUpRight size={17} />
              </div>
            </article>
          ))}
        </div>
      </section>


      <section className="access-options section-wrap" id="free-web">
        <div className="access-heading">
          <div className="eyebrow">TWO WAYS TO MOVE FORWARD</div>
          <h2>Start free. Go <em>further.</em></h2>
          <p>Use VEYLO on the web for free, or explore the dedicated Android experience.</p>
        </div>
        <div className="access-grid">
          <article className="access-card access-web">
            <div className="access-card-top"><span>01 / WEB</span><span className="access-status"><i /> FREE TO USE</span></div>
            <div className="access-symbol web-symbol"><Compass size={30} strokeWidth={1.4} /></div>
            <h3>Your growth, <em>in your browser.</em></h3>
            <p>Start building habits, planning focus sessions and keeping your progress together — with no app purchase required.</p>
            <ul>
              <li><Check size={15} /> Habits and daily check-ins</li>
              <li><Check size={15} /> Pomodoro, timer and stopwatch</li>
              <li><Check size={15} /> Your profile and connected progress</li>
            </ul>
            <a className="access-link" href={webAppUrl} target="_blank" rel="noreferrer">Open the free web app <ArrowUpRight size={17} /></a>
          </article>
          <article className="access-card access-android">
            <div className="access-card-top"><span>02 / ANDROID</span><span className="access-status access-status-soon"><i /> APP EDITION</span></div>
            <div className="apk-preview">
              <div className="apk-preview-glow" />
              <div className="apk-preview-phone">
                <div className="apk-preview-notch" />
                <div className="apk-preview-brand">V <span>VEYLO</span></div>
                <div className="apk-preview-kicker">YOUR DAY, IN MOTION</div>
                <div className="apk-preview-orb"><span>V</span></div>
                <div className="apk-preview-bars"><i /><i /><i /></div>
                <div className="apk-preview-bottom"><i /><i /><i /><i /></div>
              </div>
              <div className="apk-preview-label"><span className="preview-pulse" /> ANDROID EXPERIENCE</div>
            </div>
            <h3>More room to <em>focus.</em></h3>
            <p>See the dedicated Android app experience and its mobile-first tools. The walkthrough video will be added here.</p>
            <button className="access-link access-button" onClick={() => scrollTo('get-veylo')}>Explore Android access <ArrowUpRight size={17} /></button>
          </article>
        </div>
      </section>

      <section className="experience section-wrap" id="experience">
        <div className="experience-copy">
          <div className="eyebrow">SEE VEYLO IN ACTION</div>
          <h2>
            A clearer view
            <br />
            of <em>your progress.</em>
          </h2>
          <p>
            Explore how VEYLO brings your runs, focus sessions, habits and
            challenges into one connected experience.
          </p>
          <div className="film-meta">
            <span><i /> AN IMMERSIVE LOOK INSIDE VEYLO</span>
            <span>01 — 04 / THE EXPERIENCE</span>
          </div>
        </div>
        <div className="video-frame cinematic-film" aria-label="Autoplaying VEYLO motion showcase">
          <div className="film-grain" />
          <div className="film-orbit film-orbit-a" />
          <div className="film-orbit film-orbit-b" />
          <div className="film-beam" />
          <div className="film-scene scene-run">
            <div className="scene-kicker">01 / MOVE WITH PURPOSE</div>
            <div className="scene-route"><span /><span /><span /><span /><span /></div>
            <div className="scene-runner"><Footprints size={74} strokeWidth={1.1} /></div>
            <div className="scene-title">MAKE<br /><em>YOUR MOVE.</em></div>
            <div className="scene-detail">RUNS · ROUTES · REAL PROGRESS</div>
          </div>
          <div className="film-scene scene-focus">
            <div className="scene-kicker">02 / FIND YOUR FOCUS</div>
            <div className="scene-timer"><span>25</span><small>00</small><i /></div>
            <div className="scene-title">GIVE YOUR<br /><em>ATTENTION.</em></div>
            <div className="scene-detail">POMODORO · TIMER · FOCUS TOGETHER</div>
          </div>
          <div className="film-scene scene-habits">
            <div className="scene-kicker">03 / BUILD YOUR ROUTINE</div>
            <div className="scene-checks"><i /><i /><i /><i /></div>
            <div className="scene-title">SMALL STEPS.<br /><em>REAL MOMENTUM.</em></div>
            <div className="scene-detail">HABITS · CHECK-INS · INSIGHTS</div>
          </div>
          <div className="film-scene scene-together">
            <div className="scene-kicker">04 / GROW TOGETHER</div>
            <div className="scene-constellation"><i /><i /><i /><i /><i /></div>
            <div className="scene-title">BETTER, <em>TOGETHER.</em></div>
            <div className="scene-detail">FRIENDS · CHALLENGES · SHARED FOCUS</div>
          </div>
          <div className="film-brand">V<span>.</span> VEYLO</div>
          <div className="film-progress"><i /></div>
          <div className="video-corner">A FILM ABOUT MOVING FORWARD</div>
        </div>
        <p className="video-note">A closer look at the VEYLO experience. Take your time — explore each part before deciding what's next.</p>

        <div className="promo-video-intro">
          <div className="eyebrow">ANDROID WALKTHROUGH</div>
          <h3>The app, <em>up close.</em></h3>
          <p>The VEYLO Android demo video will appear here once the final walkthrough recording is added.</p>
          <div className="demo-video-placeholder" role="img" aria-label="VEYLO Android walkthrough video coming soon">
            <div className="demo-play-mark"><span>V</span></div>
            <div className="demo-placeholder-copy"><b>VEYLO ANDROID</b><span>WALKTHROUGH VIDEO COMING SOON</span></div>
          </div>
        </div>
      </section>

      <section className="pricing section-wrap" id="get-veylo">
        <div className="pricing-panel">
          <div className="pricing-glow" />
          <div className="pricing-copy">
            <div className="eyebrow">ONE STEP TO GET STARTED</div>
            <h2>
              Your next chapter
              <br />
              is <em>₹99 away.</em>
            </h2>
            <p>
              One-time purchase for VEYLO Android app access. Your entitlement
              is connected to your signed-in account.
            </p>
            <div className="included">
              <span>
                <Check size={15} /> Account-linked access
              </span>
              <span>
                <Check size={15} /> Verified purchase status
              </span>
              <span>
                <Check size={15} /> Private download access
              </span>
            </div>
          </div>
          <div className="price-box">
            <div className="price-label">VEYLO ANDROID ACCESS</div>
            <div className="price">
              <small>₹</small>99
            </div>
            <div className="price-once">ONE-TIME PAYMENT</div>
            <button
              className="primary-btn price-btn"
              onClick={user ? buy : signIn}
              disabled={busy}
            >
              {busy ? 'Please wait…' : user ? 'Continue to purchase' : 'Sign in with Google'} <ArrowRight size={18} />
            </button>
            <p>
              <LockKeyhole size={13} /> Sign in securely with your Google account
            </p>

          </div>
        </div>
        <div className="security-note">
          <ShieldCheck size={18} />
          <span>
            <b>Your account. Your access.</b> The APK is only the installer.
            Paid features are unlocked after server-side account and purchase
            verification.
          </span>
        </div>
      </section>

      <section className="faq section-wrap" id="faq">
        <div className="faq-intro">
          <div className="eyebrow">GOOD TO KNOW</div>
          <h2>
            Questions?
            <br />
            <em>We've got you.</em>
          </h2>
          <p>Everything you need to know before getting started with VEYLO.</p>
        </div>
        <div className="faq-list">
          {faqs.map(([q, a], i) => (
            <div
              className={faqOpen === i ? 'faq-item expanded' : 'faq-item'}
              key={q}
            >
              <button onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                <span>{q}</span>
                <ChevronDown size={19} />
              </button>
              {faqOpen === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </section>

      {isAdmin && (
        <section className="admin-section section-wrap" id="admin">
          <div className="admin-panel">
            <div className="admin-heading">
              <div>
                <div className="eyebrow">RESTRICTED AREA</div>
                <h2>VEYLO <em>Admin.</em></h2>
                <p>Signed in as the designated VEYLO administrator.</p>
              </div>
              <span className="admin-status"><i /> ADMIN IDENTITY RECOGNIZED</span>
            </div>
            <div className="admin-details-grid">
              <article className="admin-detail-card">
                <span>ADMIN ACCOUNT</span>
                <b>ch4inmay@gmail.com</b>
                <small>Visible only to this verified Google account.</small>
              </article>
              <article className="admin-detail-card">
                <span>CUSTOMER CARE</span>
                <b>v2eylo1@gmail.com</b>
                <a href="mailto:v2eylo1@gmail.com">Open customer-care email <ArrowUpRight size={14} /></a>
              </article>
            </div>
            <div className="admin-security-note">
              <LockKeyhole size={17} />
              <p>Admin identity is recognized in the website interface. Protected controls, customer records, orders and payment actions must still be authorized by Supabase Edge Functions and database policies before they are enabled here.</p>
            </div>
          </div>
        </section>
      )}

      <footer className="footer">
        <div className="footer-top">
          <button className="brand" onClick={() => scrollTo('top')}>
            <span className="brand-mark">V</span>
            <span>VEYLO</span>
          </button>
          <span className="footer-tag">Become better, every day.</span>
          <button className="back-top" onClick={() => scrollTo('top')}>
            BACK TO TOP ↑
          </button>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VEYLO. Keep moving forward.</span>
          <span className="footer-contact">Customer care: <a href="mailto:v2eylo1@gmail.com">v2eylo1@gmail.com</a></span>
          <span>Movement · Focus · Growth</span>
        </div>
      </footer>

      {notice && (
        <div className="notice-backdrop" onClick={() => setNotice('')}>
          <div className="notice" onClick={e => e.stopPropagation()}>
            <button className="notice-close" onClick={() => setNotice('')}>
              <X size={18} />
            </button>
            <div className="notice-icon">
              <LockKeyhole size={21} />
            </div>
            <h3>One more step</h3>
            <p>{notice}</p>
            <button className="primary-btn" onClick={() => setNotice('')}>
              Got it <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

    </main>
  );
}

export default App;
