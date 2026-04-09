import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, Shield, Activity, Zap, Server, Code, Sun, Moon,
  ArrowRight, Github, Radio, BarChart3, ChevronRight
} from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useState, useEffect } from 'react';

const features = [
  { icon: Search, title: 'Intent-Based API Discovery', desc: 'Search APIs using natural language intent queries.' },
  { icon: Server, title: 'API Gateway Routing', desc: 'Intelligent request routing with load balancing.' },
  { icon: Shield, title: 'Redis Rate Limiting', desc: 'Multiple algorithms: Fixed Window, Sliding Window, Token Bucket.' },
  { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Live dashboards with traffic monitoring and insights.' },
  { icon: Activity, title: 'API Monitoring', desc: 'Health checks, latency tracking, and uptime monitoring.' },
  { icon: Code, title: 'Developer Friendly', desc: 'RESTful APIs with comprehensive documentation.' },
];

const pipelineNodes = ['Client', 'API Gateway', 'Redis Rate Limiter', 'Backend'];

function AnimatedPipeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setActiveIdx((i) => (i + 1) % 4), 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap">
      {pipelineNodes.map((node, i) => (
        <div key={node} className="flex items-center gap-2 md:gap-4">
          <motion.div
            className={`rounded-xl border px-4 py-3 text-xs md:text-sm font-mono font-medium transition-all duration-300 ${
              activeIdx === i
                ? 'border-primary bg-primary/10 text-primary shadow-[var(--shadow-glow)]'
                : 'border-border bg-card text-muted-foreground'
            }`}
            animate={activeIdx === i ? { scale: 1.05 } : { scale: 1 }}
          >
            {node}
          </motion.div>
          {i < 3 && (
            <div className="relative h-0.5 w-6 md:w-12 bg-border overflow-hidden rounded-full">
              <motion.div
                className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-primary"
                animate={{ x: activeIdx > i ? '100%' : '-100%' }}
                transition={{ duration: 0.4 }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Landing() {
  const { isDark, toggle } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container flex h-14 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">SmartAPI</span>
          </Link>
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login" className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Login</Link>
            <Link to="/signup" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(var(--primary)/0.15)_0%,_transparent_70%)]" />
        <div className="relative container py-24 md:py-36 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
              <Radio className="h-3 w-3" /> Live Rate Limiting
            </div>
            <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-primary-foreground md:text-6xl">
              Smart API Rate Limiter &{' '}
              <span className="gradient-text">API Discovery</span> Platform
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-primary-foreground/70 md:text-lg">
              Discover APIs based on user intent and protect them with intelligent rate limiting algorithms.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link to="/signup" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/20 px-6 py-3 text-sm font-semibold text-primary-foreground/90 hover:bg-primary-foreground/10 transition-colors">
                Login
              </Link>
              <a href="https://github.com/Tanyakumari5/Smart-API-Rate-Limiter-API-Discovery" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/20 px-6 py-3 text-sm font-semibold text-primary-foreground/90 hover:bg-primary-foreground/10 transition-colors">
                <Github className="h-4 w-4" /> View GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Animated Request Flow */}
      <section className="border-b border-border py-16">
        <div className="container text-center">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Request Pipeline</h2>
          <p className="mb-10 text-2xl font-bold text-foreground">Animated Request Flow</p>
          <AnimatedPipeline />
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-foreground">Platform Features</h2>
            <p className="mt-3 text-muted-foreground">Everything you need to manage and protect your APIs.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <motion.div
                key={f.title}
                whileHover={{ y: -4 }}
                className="group rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-2.5 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-semibold text-card-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">System Architecture</h2>
          <p className="text-muted-foreground mb-10 max-w-xl mx-auto">A distributed system designed for high throughput and low latency API management.</p>
          <div className="mx-auto max-w-3xl grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: 'API Gateway', desc: 'Routes requests, validates tokens, applies middleware' },
              { title: 'Redis Layer', desc: 'High-speed rate limiting with atomic Lua scripts' },
              { title: 'Backend Services', desc: 'Microservices with health monitoring and discovery' },
            ].map((a) => (
              <div key={a.title} className="rounded-xl border border-border bg-card p-6 text-left">
                <h3 className="font-semibold text-card-foreground mb-2">{a.title}</h3>
                <p className="text-sm text-muted-foreground">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Console Preview CTA */}
      <section className="py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Developer Console</h2>
          <p className="text-muted-foreground mb-8">A powerful dashboard to monitor, test, and manage your API infrastructure.</p>
          <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
            Open Console <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary">
              <Zap className="h-3 w-3 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-foreground">SmartAPI Platform</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 Smart API Rate Limiter. Built with React + Vite.</p>
          <a href="https://github.com/Tanyakumari5/Smart-API-Rate-Limiter-API-Discovery" target="_blank" rel="noreferrer" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
