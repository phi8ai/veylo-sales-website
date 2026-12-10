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
