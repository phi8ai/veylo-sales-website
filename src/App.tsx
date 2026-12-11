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

const supabaseUrl = 'https://fgbmzuxiecrmhysngrla.supabase.co';
const supabaseAnonKey = 'sb_publishable_6niEh_k_4uApH7GkSNw9hw_4G91DAIa';
const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const faqs = [
  [
    'What is included with VEYLO Android?',
    'VEYLO brings GPS run tracking, Pomodoro and custom focus tools, habits, progress insights, friends and challenges into one Android app.',
  ],
  [
    'Is ₹99 a subscription?',
    'The listed price is a one-time payment for Android app access. It is not a monthly subscription.',
  ],
  [
    'How does payment work?',
    'After signing in with Google, you will be sent to Paytm secure checkout. Your order is not marked paid just because the browser returns to this website.',
  ],
  [
    'How is my payment verified?',
    'VEYLO must confirm the order with Paytm from the server and check the final transaction status, order ID and amount before granting access.',
  ],
  [
    'What happens after payment succeeds?',
    'Once Paytm confirms the payment, the website opens your account-linked install page. Tap Install to download the APK.',
  ],
  [
    'Does the app install automatically?',
    'No website can silently install an Android app. Tap Install to download the APK, then follow the confirmation prompt shown by Android.',
  ],
  [
    'Can I use the same account on another phone?',
    'Your purchase is linked to your VEYLO account. Sign in with the same Google account to check your access on another supported Android device.',
  ],
  [
    'Need help with an order or installation?',
    'Email v2eylo1@gmail.com and include your VEYLO account email and Paytm order reference. Never email passwords, OTPs or payment credentials.',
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
  const [installUrl, setInstallUrl] = useState('');
  const [showInstall, setShowInstall] = useState(false);
  const [paymentCheckStarted, setPaymentCheckStarted] = useState(false);
  const [adminStatus, setAdminStatus] = useState<'idle' | 'checking' | 'authorized' | 'denied' | 'unavailable'>('idle');
  const [adminData, setAdminData] = useState<any>(null);
  const [adminRefresh, setAdminRefresh] = useState(0);
  const configured = Boolean(supabase);
  // This email is only a UI hint. The admin-dashboard Edge Function must
  // independently verify the signed-in user before returning any admin data.
  const isAdminCandidate = Boolean(
    user?.email_confirmed_at && user?.email?.toLowerCase() === 'ch4inmay@gmail.com'
  );
  const isAdmin = adminStatus === 'authorized';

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
    if (!supabase || !isAdminCandidate) {
      setAdminStatus('idle');
      setAdminData(null);
      return;
    }
    let cancelled = false;
    setAdminStatus('checking');
    setAdminData(null);
    supabase.functions.invoke('admin-dashboard', { body: { action: 'overview' } })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          setAdminStatus('unavailable');
          return;
        }
        if (data?.authorized === true) {
          setAdminData(data.dashboard ?? data);
          setAdminStatus('authorized');
        } else {
          setAdminStatus('denied');
        }
      })
      .catch(() => {
        if (!cancelled) setAdminStatus('unavailable');
      });
    return () => { cancelled = true; };
  }, [user?.id, isAdminCandidate, adminRefresh]);

  useEffect(() => {
    if (!supabase || !user || paymentCheckStarted) return;
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('orderId');
    const paymentReturn = params.get('payment') === 'return' && Boolean(orderId);
    const installRequested = params.get('page') === 'install';
    if (!paymentReturn && !installRequested) return;

    setPaymentCheckStarted(true);
    setBusy(true);
    const openInstallAfterVerification = async () => {
      if (paymentReturn && orderId) {
        const { data: verification, error: verifyError } = await supabase.functions.invoke(
          'verify-paytm-payment', { body: { order_id: orderId } }
        );
        if (verifyError || verification?.verified !== true) {
          setNotice('Paytm has not confirmed this order yet. No app access has been unlocked. Please wait a moment and check again.');
          setBusy(false);
          return;
        }
      }
      const { data: access, error: accessError } = await supabase.functions.invoke('get-app-access');
      if (!accessError && access?.entitled === true && access?.download_url) {
        setEntitled(true);
        setInstallUrl(access.download_url);
        setShowInstall(true);
        window.history.replaceState({}, '', `${window.location.pathname}?page=install`);
      } else {
        setNotice('We could not find verified VEYLO app access for this account. If you just paid, allow Paytm confirmation to finish and try again.');
      }
      setBusy(false);
    };
    void openInstallAfterVerification();
  }, [user, paymentCheckStarted]);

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
      setInstallUrl(data.download_url);
      setShowInstall(true);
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

  if (showInstall && installUrl) {
    return (
      <main className="install-page">
        <div className="install-orbit install-orbit-one" />
        <div className="install-orbit install-orbit-two" />
        <div className="install-card">
          <div className="install-brand"><span className="brand-mark">V</span><span>VEYLO</span></div>
          <div className="install-success-mark"><Check size={30} /></div>
          <div className="eyebrow">PURCHASE VERIFIED</div>
          <h1>Your next chapter<br /><em>starts here.</em></h1>
          <p>Your VEYLO Android access is active for this account. Download the app to your Android device to continue.</p>
          <button className="primary-btn install-action" onClick={() => window.location.assign(installUrl)}>
            Install VEYLO <ArrowDown size={18} />
          </button>
          <div className="install-footnote"><ShieldCheck size={16} /> Secure, account-linked download</div>
          <p className="install-help">After the download finishes, open the APK and follow Android's installation confirmation.</p>
          <button className="install-back" onClick={() => { setShowInstall(false); setInstallUrl(''); window.history.replaceState({}, '', window.location.pathname); }}>Back to VEYLO</button>
        </div>
      </main>
    );
  }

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
          <button onClick={() => scrollTo('features')}>Features</button>
          <button onClick={() => scrollTo('your-journey')}>Your journey</button>
          <button onClick={() => scrollTo('get-veylo')}>Android APK</button>
          <button onClick={() => scrollTo('faq')}>FAQ</button>
          {isAdminCandidate && (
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


      <section className="journey section-wrap" id="your-journey">
        <div className="journey-heading">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR GROWTH, MADE VISIBLE</div>
          <h2>Meet the person<br />you’re <em>becoming.</em></h2>
          <p>VEYLO turns the work you put into yourself into a journey you can look back on — and keep building.</p>
        </div>
        <div className="journey-showcase">
          <div className="journey-planet-card">
            <div className="planet-label"><span className="planet-live-dot" /> YOUR PERSONAL PLANET</div>
            <div className="planet-visual" aria-hidden="true">
              <div className="planet-halo" /><div className="planet-orbit planet-orbit-one" /><div className="planet-orbit planet-orbit-two" />
              <div className="planet-sphere"><span className="planet-continent planet-continent-one" /><span className="planet-continent planet-continent-two" /><span className="planet-shine" /></div>
              <span className="planet-star planet-star-one">✦</span><span className="planet-star planet-star-two">✧</span><span className="planet-star planet-star-three">·</span>
            </div>
            <div className="planet-card-foot"><div><b>A world that reflects your journey.</b><span>Your progress shapes your personal space.</span></div><Sparkles size={19} /></div>
          </div>
          <div className="journey-story">
            <article className="journey-step journey-old">
              <div className="journey-step-top"><span className="journey-step-number">01</span><span className="journey-step-tag">REFLECT</span></div>
              <h3>Old Self</h3>
              <p>See the habits, choices and milestones that brought you here. Your past is a record to learn from — not a label that defines you.</p>
              <div className="journey-step-line"><span /></div>
            </article>
            <article className="journey-step journey-new">
              <div className="journey-step-top"><span className="journey-step-number">02</span><span className="journey-step-tag">BUILD</span></div>
              <h3>New Self</h3>
              <p>Set intentions, show up for your routines and keep moving. Your next chapter is built through the small actions you choose today.</p>
              <div className="journey-step-line"><span /></div>
            </article>
            <article className="journey-step journey-world">
              <div className="journey-step-top"><span className="journey-step-number">03</span><span className="journey-step-tag">SEE IT GROW</span></div>
              <h3>Your Planet</h3>
              <p>A personal visual world connected to your VEYLO identity — a reminder that growth is a journey, not a race against someone else.</p>
              <div className="journey-step-line"><span /></div>
            </article>
          </div>
        </div>
        <p className="journey-footnote"><Sparkles size={14} /> Your journey is personal. Progress is about becoming more intentional, one day at a time.</p>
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

        <div className="promo-video-intro real-walkthrough-intro">
          <div className="eyebrow">ANDROID WALKTHROUGH</div>
          <h3>The app, <em>up close.</em></h3>
          <p>Hear the VEYLO walkthrough, then see the real Friends and Profile screens — including username discovery and privacy controls.</p>
          <div className="promo-video-shell real-walkthrough-shell">
            <video
              className="real-walkthrough-video"
              controls
              playsInline
              preload="metadata"
              aria-label="45-second VEYLO feature walkthrough with voice-over and Friends and Profile screen demonstrations"
              onTimeUpdate={(event) => { if (event.currentTarget.currentTime >= 45) { event.currentTarget.pause(); event.currentTarget.currentTime = 45; } }}
            >
              <source src="https://media.base44.com/videos/public/6b146ecc8d3d1a4bd11ee095/3249889c1ec61b9e05481dfd8e6cc087_VEYLO-feature-walkthrough-web.mp4#t=0,45" type="video/mp4" />
              Your browser does not support embedded video. You can still download the VEYLO walkthrough.
            </video>
            <div className="promo-video-caption">
              <span>VOICE-OVER FEATURE WALKTHROUGH</span>
              <span>FRIENDS · PROFILE · PRIVACY</span>
            </div>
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
              {busy ? 'Please wait…' : user ? 'Buy VEYLO — ₹99' : 'Sign in to buy — ₹99'} <ArrowRight size={18} />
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

      {isAdminCandidate && (
        <section className="admin-section section-wrap" id="admin">
          <div className="admin-panel">
            <div className="admin-heading">
              <div>
                <div className="eyebrow">PRIVATE CONTROL ROOM</div>
                <h2>VEYLO <em>Admin.</em></h2>
                <p>Signed in as {user?.email}. Admin data is released only after server-side authorization.</p>
              </div>
              <div className={`admin-status ${isAdmin ? 'is-authorized' : ''}`}>
                <i /> {adminStatus === 'checking' ? 'VERIFYING ACCESS' : adminStatus === 'authorized' ? 'ADMIN VERIFIED' : adminStatus === 'denied' ? 'ACCESS DENIED' : adminStatus === 'unavailable' ? 'BACKEND NOT CONNECTED' : 'NOT VERIFIED'}
              </div>
            </div>

            {adminStatus === 'checking' && (
              <div className="admin-state-card"><div className="admin-state-spinner" /><b>Checking administrator access</b><p>Verifying your signed-in account with the secure backend.</p></div>
            )}
            {adminStatus === 'unavailable' && (
              <div className="admin-state-card admin-state-warning">
                <LockKeyhole size={25} />
                <b>Admin backend setup is still required</b>
                <p>The dashboard is safely locked because the <code>admin-dashboard</code> Supabase Edge Function is not available yet. The email shown here does not grant access by itself. No customer or payment data is exposed.</p>
                <button className="admin-refresh-btn" onClick={() => setAdminRefresh(v => v + 1)}>Check again <ArrowRight size={15} /></button>
              </div>
            )}
            {adminStatus === 'denied' && (
              <div className="admin-state-card admin-state-warning"><ShieldCheck size={25} /><b>Administrator access was not approved</b><p>The server did not authorize this account. No admin data has been loaded.</p></div>
            )}
            {isAdmin && (
              <>
                <div className="admin-dashboard-toolbar">
                  <div><span className="admin-live-dot" /> SECURE OVERVIEW <small>Read-only dashboard</small></div>
                  <button className="admin-refresh-btn" onClick={() => setAdminRefresh(v => v + 1)}>Refresh data <ArrowRight size={15} /></button>
                </div>
                <div className="admin-metrics-grid">
                  <article className="admin-metric"><span>PAID ORDERS</span><b>{adminData?.metrics?.paid_orders ?? '—'}</b><small>Confirmed by payment backend</small></article>
                  <article className="admin-metric"><span>REVENUE</span><b>{typeof adminData?.metrics?.revenue_paise === 'number' ? `₹${(adminData.metrics.revenue_paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}</b><small>Successful payments only</small></article>
                  <article className="admin-metric"><span>ACTIVE ACCESS</span><b>{adminData?.metrics?.active_entitlements ?? '—'}</b><small>Verified VEYLO accounts</small></article>
                  <article className="admin-metric"><span>PENDING ORDERS</span><b>{adminData?.metrics?.pending_orders ?? '—'}</b><small>Awaiting final confirmation</small></article>
                </div>
                <div className="admin-orders-panel">
                  <div className="admin-orders-heading"><div><span className="eyebrow">TRANSACTION ACTIVITY</span><h3>Recent orders</h3></div><span>Latest first</span></div>
                  {Array.isArray(adminData?.recent_orders) && adminData.recent_orders.length > 0 ? (
                    <div className="admin-orders-table-wrap"><table className="admin-orders-table"><thead><tr><th>ORDER</th><th>ACCOUNT</th><th>AMOUNT</th><th>STATUS</th><th>DATE</th></tr></thead><tbody>{adminData.recent_orders.map((order: any, index: number) => <tr key={order.order_id ?? index}><td>{order.order_id ?? '—'}</td><td>{order.customer_email ?? '—'}</td><td>{typeof order.amount_paise === 'number' ? `₹${(order.amount_paise / 100).toFixed(2)}` : '—'}</td><td><span className={`order-status status-${String(order.status ?? 'unknown').toLowerCase()}`}>{order.status ?? 'Unknown'}</span></td><td>{order.created_at ? new Date(order.created_at).toLocaleDateString('en-IN') : '—'}</td></tr>)}</tbody></table></div>
                  ) : <div className="admin-empty-state">No order records were returned by the secure dashboard service.</div>}
                </div>
                <div className="admin-security-note"><LockKeyhole size={17} /><p>Payment status, customer records and access changes must remain server-authorized. This dashboard is read-only; refund, grant and revoke controls will not appear until their protected backend actions are implemented and tested.</p></div>
              </>
            )}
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
