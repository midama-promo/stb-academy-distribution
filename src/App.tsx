/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/public/Navbar';
import { Hero } from './components/public/Hero';
import { HowItWorks } from './components/public/HowItWorks';
import { Requirements } from './components/public/Requirements';
import { QualityControl } from './components/public/QualityControl';
import { AmapianoFocus } from './components/public/AmapianoFocus';
import { ContactSection } from './components/public/ContactSection';
import { Policies } from './components/public/Policies';
import { Footer } from './components/public/Footer';
import { ReleasesShowcase } from './components/public/ReleasesShowcase';

// Modals & Dashboards
import { AuthModal, AuthTabMode } from './components/auth/AuthModal';
import { ReleaseDetailModal } from './components/client/ReleaseDetailModal';
import { ClientDashboard } from './components/client/ClientDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { PublicSharePage } from './components/public/PublicSharePage';
import { NotificationCenterModal } from './components/client/NotificationCenterModal';
import { Release } from './types';

function ThemeControl() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try { return (localStorage.getItem('stbacademy-theme') as 'dark' | 'light') || 'dark'; } catch { return 'dark'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try { localStorage.setItem('stbacademy-theme', theme); } catch { /* private browsing */ }
  }, [theme]);
  return <button type="button" className="ma-theme-toggle" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
    {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}<span>{theme === 'dark' ? 'LIGHT MODE' : 'DARK MODE'}</span>
  </button>;
}

function PremiumInteractionFX() {
  useEffect(() => {
    const root = document.body;
    // Full-viewport fluid canvas: pointer velocity creates overlapping refractive
    // wave fronts across every route, modal and dashboard (not just the cursor).
    const canvas = document.createElement('canvas');
    canvas.className = 'premium-fluid-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    root.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.7);
    let waves: Array<{x:number;y:number;r:number;life:number;strength:number;vx:number;vy:number}> = [];
    const resize = () => { width = window.innerWidth; height = window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 1.7); canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr); canvas.style.width = `${width}px`; canvas.style.height = `${height}px`; ctx?.setTransform(dpr,0,0,dpr,0,0); };
    resize(); window.addEventListener('resize', resize);
    let previousX = -1, previousY = -1, lastTrail = 0;
    const fluidMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const x=event.clientX,y=event.clientY, dx=previousX<0?0:x-previousX, dy=previousY<0?0:y-previousY;
      const speed=Math.min(1,Math.hypot(dx,dy)/34);
      if (performance.now()-lastTrail>22 && Math.hypot(dx,dy)>3) {
        waves.push({x,y,r:8,life:1,strength:.25+speed*.75,vx:dx*.08,vy:dy*.08});
        if (speed>.55) waves.push({x:x-dx*.22,y:y-dy*.22,r:5,life:.8,strength:speed*.45,vx:dx*.04,vy:dy*.04});
        if(waves.length>42) waves.splice(0,waves.length-42); lastTrail=performance.now();
      }
      previousX=x;previousY=y;
    };
    let frame=0;
    const drawFluid=()=>{
      if(!ctx){return;} ctx.clearRect(0,0,width,height);
      waves=waves.filter(w=>w.life>.025);
      for(const w of waves){
        w.r+=1.45+w.strength*2.2; w.life*=.972; w.x+=w.vx;w.y+=w.vy;w.vx*=.985;w.vy*=.985;
        const alpha=w.life*w.strength;
        ctx.save(); ctx.globalCompositeOperation='screen';
        ctx.beginPath();ctx.arc(w.x,w.y,w.r,0,Math.PI*2);ctx.strokeStyle=`rgba(245,245,255,${alpha*.24})`;ctx.lineWidth=1.2+alpha*1.8;ctx.shadowBlur=18*alpha;ctx.shadowColor='rgba(249,115,22,.55)';ctx.stroke();
        ctx.beginPath();ctx.arc(w.x-2,w.y-2,Math.max(1,w.r-3),Math.PI*1.05,Math.PI*1.85);ctx.strokeStyle=`rgba(255,255,255,${alpha*.34})`;ctx.lineWidth=1;ctx.stroke();
        ctx.restore();
      }
      frame=requestAnimationFrame(drawFluid);
    }; frame=requestAnimationFrame(drawFluid);
    const cursor = document.createElement('div');
    cursor.className = 'premium-cursor-orb';
    cursor.setAttribute('aria-hidden', 'true');
    root.appendChild(cursor);
    let lastX = 0, lastY = 0, raf = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      lastX = event.clientX; lastY = event.clientY;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        cursor.style.setProperty('--cursor-x', `${lastX}px`);
        cursor.style.setProperty('--cursor-y', `${lastY}px`);
        cursor.classList.add('is-visible');
      });
    };
    const down = (event: PointerEvent) => {
      const wave = document.createElement('span');
      wave.className = 'premium-touch-wave';
      wave.style.left = `${event.clientX}px`;
      wave.style.top = `${event.clientY}px`;
      root.appendChild(wave);
      wave.addEventListener('animationend', () => wave.remove(), { once: true });
      const target = event.target instanceof Element ? event.target.closest('button,a,[role="button"],input[type="submit"]') : null;
      if (target instanceof HTMLElement) {
        const variants = ['flip', 'mix', 'blur-in', 'blur-out', 'bounce', 'tilt', 'glitch'];
        const variant = variants[Math.floor(Math.random() * variants.length)];
        target.classList.remove('premium-action-flip','premium-action-mix','premium-action-blur-in','premium-action-blur-out','premium-action-bounce','premium-action-tilt','premium-action-glitch');
        target.classList.add(`premium-action-${variant}`);
        target.addEventListener('animationend', () => target.classList.remove(`premium-action-${variant}`), { once: true });
      }
    };
    const leave = () => cursor.classList.remove('is-visible');
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointermove', fluidMove, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(frame); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', fluidMove); canvas.remove(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); document.removeEventListener('pointerleave', leave); cursor.remove(); };
  }, []);
  return null;
}

function MotionSystem() {
  useEffect(() => {
    const reveal = () => {
      const candidates = document.querySelectorAll<HTMLElement>('main section, body > #root section, .max-w-7xl > div, [class*="rounded-xl"], [class*="rounded-2xl"], [class*="shadow"]');
      candidates.forEach((el, i) => {
        if (el.closest('.ma-theme-toggle') || el.hasAttribute('data-motion-ready')) return;
        el.setAttribute('data-motion-ready', 'true');
        el.classList.add('ma-motion-item');
        el.dataset.motionDirection = i % 3 === 0 ? 'left' : i % 3 === 1 ? 'up' : 'right';
      });
      const items = document.querySelectorAll<HTMLElement>('.ma-motion-item:not(.ma-motion-visible)');
      if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('ma-motion-visible')); return; }
      items.forEach(el => observer.observe(el));
    };
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('ma-motion-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -25px 0px' });
    reveal();
    const mutation = new MutationObserver(records => {
      reveal();
      records.forEach(record => record.addedNodes.forEach(node => {
        if (!(node instanceof HTMLElement)) return;
        const candidates = [node, ...Array.from(node.querySelectorAll<HTMLElement>('[role=dialog], [role=menu], [role=listbox], .fixed.inset-0, [data-state=open]'))];
        candidates.forEach(el => {
          if (el.matches('.premium-fluid-canvas,.premium-cursor-orb,.premium-touch-wave')) return;
          if (el.matches('[role=dialog],.fixed.inset-0,[data-state=open]')) el.classList.add('premium-overlay-enter');
          else if (el.parentElement === document.getElementById('root')) el.classList.add('premium-page-enter');
        });
      }));
    });
    mutation.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); mutation.disconnect(); };
  }, []);
  return null;
}

function BrandCopyright() {
  return <div className="stb-copyright">{new Date().getFullYear()} (C) STB Academy</div>;
}

function MainContent() {
  const { user, isLoading, isImpersonating } = useAuth();

  // Navigation view state
  const [currentView, setCurrentView] = useState<'public' | 'client' | 'admin' | 'share'>('public');
  const [shareRefNumber, setShareRefNumber] = useState<string | null>(null);

  // Modals state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<AuthTabMode>('signin');
  const [selectedRelease, setSelectedRelease] = useState<Release | null>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const openAuth = (tab: AuthTabMode = 'signin') => {
    setAuthTab(tab);
    setIsAuthOpen(true);
  };

  // Check URL parameters on mount (?ref=..., ?auth=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const refParam = params.get('ref');
    const authParam = params.get('auth');

    if (refParam) {
      setShareRefNumber(refParam.toUpperCase());
      setCurrentView('share');
    } else if (authParam) {
      openAuth('signin');
    }
  }, []);

  // When user signs in, automatically switch to appropriate portal view if still on public
  useEffect(() => {
    // Authentication is the source of truth for portal routing. This also fixes the
    // stale-view bug where an admin could inherit a previous client's dashboard.
    if (currentView === 'share') return;
    if (user) {
      setCurrentView(user.role === 'admin' ? 'admin' : 'client');
    } else {
      setCurrentView('public');
    }
  }, [user]);

  const handleOpenShare = (refNumber: string) => {
    setShareRefNumber(refNumber);
    setCurrentView('share');
    setSelectedRelease(null);
    window.history.pushState({}, '', `?ref=${refNumber}`);
  };

  const handleBackToPublic = () => {
    setShareRefNumber(null);
    if (user) {
      setCurrentView(user.role === 'admin' ? 'admin' : 'client');
    } else {
      setCurrentView('public');
    }
    window.history.pushState({}, '', window.location.pathname);
  };

  const handleGoToDashboard = () => {
    if (!user) {
      openAuth('signin');
    } else if (user.role === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('client');
    }
  };

  if (isLoading) {
    return (
      <div className="premium-loader-screen min-h-screen flex flex-col items-center justify-center space-y-6">
        <div className="premium-loader" aria-label="Loading"><span/><span/><span/><span/></div>
        <span className="text-xs font-mono tracking-[.24em] text-neutral-300">INITIALIZING STB ACADEMY · DISTRIBUTION</span>
      </div>
    );
  }

  // 1. Shareable Release Showcase view
  if (currentView === 'share' && shareRefNumber) {
    return (
      <PublicSharePage
        refNumber={shareRefNumber}
        onBack={handleBackToPublic}
      />
    );
  }

  // 2. Admin Portal view
  if (user?.role === 'admin' && currentView === 'admin') {
    return (
      <>
        <AdminDashboard
          onSelectRelease={(rel) => setSelectedRelease(rel)}
          onOpenSharePage={handleOpenShare}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          onGoHome={() => setCurrentView('public')}
          onStatusUpdated={(updated) => {
            setSelectedRelease(updated);
            window.dispatchEvent(new CustomEvent('stbacademy:release-status-updated', { detail: updated }));
          }}
        />

        {/* Release Detail Inspector */}
        <ReleaseDetailModal
          release={selectedRelease}
          isOpen={selectedRelease !== null}
          onClose={() => setSelectedRelease(null)}
          onOpenSharePage={handleOpenShare}
          isAdmin={true}
          isSuperAdmin={user.isPlatformOwner === true}
          allowClientActions={!isImpersonating}
          onStatusUpdated={(updated) => {
            setSelectedRelease(updated);
            window.dispatchEvent(new CustomEvent('stbacademy:release-status-updated', { detail: updated }));
          }}
        />

        {/* Notification Center */}
        <NotificationCenterModal
          isOpen={isNotificationsOpen}
          onClose={() => setIsNotificationsOpen(false)}
        />
        <BrandCopyright />
      </>
    );
  }

  // 3. Client Dashboard view
  if (user && currentView === 'client') {
    return (
      <>
        <ClientDashboard
          onSelectRelease={(rel) => setSelectedRelease(rel)}
          onOpenSharePage={handleOpenShare}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          onGoHome={() => setCurrentView('public')}
        />

        {/* Release Detail View */}
        <ReleaseDetailModal
          release={selectedRelease}
          isOpen={selectedRelease !== null}
          onClose={() => setSelectedRelease(null)}
          onOpenSharePage={handleOpenShare}
          isAdmin={false}
          allowClientActions={true}
          onStatusUpdated={(updated) => {
            setSelectedRelease(updated);
            window.dispatchEvent(new CustomEvent('stbacademy:release-status-updated', { detail: updated }));
          }}
        />

        {/* Notification Center */}
        <NotificationCenterModal
          isOpen={isNotificationsOpen}
          onClose={() => setIsNotificationsOpen(false)}
        />
        <BrandCopyright />
      </>
    );
  }

  // 4. Default Public Website Landing Page
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col justify-between selection:bg-orange-600 selection:text-white">
      <div>
        {/* Navigation bar */}
        <Navbar
          onOpenSignIn={() => openAuth('signin')}
        onOpenSignUp={() => openAuth('signup')}
          onOpenContact={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onGoToDashboard={handleGoToDashboard}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
        />

        {/* Hero Section */}
        <Hero
          onOpenSignIn={() => openAuth('signin')}
          onOpenSignUp={() => openAuth('signup')}
          onOpenContact={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onLookupRef={handleOpenShare}
        />

        <section className="relative overflow-hidden border-y border-orange-900/40 bg-gradient-to-br from-orange-950/50 via-neutral-950 to-neutral-900 py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mb-8 max-w-3xl"><p className="text-xs font-black uppercase tracking-[.25em] text-orange-400">Free distribution for independent labels & artists</p><h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">Your sound. Your rights. A worldwide release pathway.</h2><p className="mt-3 text-sm leading-6 text-neutral-400">One free distribution service for independent record labels and artists, covering audio releases, royalties and release administration.</p></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[{v:'FREE',t:'No upfront or subscription fees'},{v:'80 / 20',t:'Artist / STB Academy royalty split'},{v:'300+',t:'Music stores in the distribution network'},{v:'FREE',t:'Eligible YouTube Content ID submissions'},{v:'UNLIMITED',t:'Artist profiles and release submissions'}].map(x=><div key={x.t} className="rounded-2xl border border-orange-900/40 bg-neutral-900/70 p-5"><strong className="block text-2xl font-black text-orange-300">{x.v}</strong><span className="mt-2 block text-xs leading-5 text-neutral-300">{x.t}</span></div>)}</div><p className="mt-5 max-w-4xl text-[10px] leading-5 text-neutral-500">STB Academy charges no upfront or subscription fee for its distribution portal. The 80/20 royalty split applies to royalties actually received. Third-party store coverage, YouTube Content ID eligibility and platform deliveries remain subject to partner coverage, terms, technical requirements and approval. Submission does not guarantee acceptance or placement.</p></div></section>

        {/* Public client releases catalogue */}
        <ReleasesShowcase />

        {/* How It Works Section */}
        <HowItWorks />


        {/* Technical Requirements Section */}
        <Requirements />

        {/* Review & Quality Control Process */}
        <QualityControl />

        {/* Amapiano & Afro independent artist focus */}
        <AmapianoFocus />

        {/* Public Policies */}
        <Policies />

        {/* Contact / Enquiries Form */}
        <ContactSection />
      </div>

      {/* Professional Footer */}
      <Footer
        onOpenSignIn={() => openAuth('signin')}
        onOpenContact={() => {
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onGoToDashboard={handleGoToDashboard}
      />
      <BrandCopyright />

      {/* Secure OTP Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        initialTab={authTab}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={() => {
          // Handled via user state effect
        }}
      />

      {/* Notifications Modal */}
      <NotificationCenterModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />
    </div>
  );
}

function AppRoute() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const reserved = ['', 'index.html', 'favicon.ico', 'robots.txt'];
  return <><MotionSystem /><PremiumInteractionFX /><ThemeControl /><MainContent /></>;
}

export default function App() {
  return <AuthProvider><AppRoute /></AuthProvider>;
}
