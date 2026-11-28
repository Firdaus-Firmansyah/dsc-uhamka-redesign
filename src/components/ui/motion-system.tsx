'use client';

import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion, useReducedMotion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/** Smooth wheel scrolling synchronized with GSAP ScrollTrigger across all pages. */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      prevent: (node) =>
        Boolean(
          node.closest('[role="dialog"], .dialog-content, .chat-messages, .command-results')
        ),
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current && !window.location.hash) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
}

function splitNodeWords(node: ReactNode, prefix: string): ReactNode {
  if (typeof node === 'string') {
    return node.split(/(\s+)/).map((part, i) => {
      if (!part) return null;
      if (/^\s+$/.test(part)) return part;
      return (
        <span className="gsap-word-mask" key={`${prefix}-w-${i}`}>
          <span className="gsap-word">{part}</span>
        </span>
      );
    });
  }
  if (Array.isArray(node)) {
    return node.map((child, i) => (
      <Fragment key={`${prefix}-a-${i}`}>{splitNodeWords(child, `${prefix}-${i}`)}</Fragment>
    ));
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    if (!node.props.children) return node;
    return cloneElement(node as ReactElement<{ children?: ReactNode }>, {
      children: Children.map(node.props.children, (child, i) =>
        splitNodeWords(child, `${prefix}-c-${i}`)
      ),
    });
  }
  return node;
}

/** Heading that reveals word-by-word on scroll via GSAP + ScrollTrigger. */
export function SplitHeading({
  as: Tag = 'h2',
  className = '',
  id,
  delay = 0,
  children,
}: {
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  id?: string;
  delay?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('.gsap-word');
      if (!words.length) return;
      gsap.fromTo(
        words,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.68,
          delay,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <Tag ref={ref} id={id} className={className || undefined}>
      {splitNodeWords(children, 'sh')}
    </Tag>
  );
}

const cardEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Motion container for cards with staggered scroll reveal and spring hover micro-interaction. */
export function MotionCard({
  as = 'div',
  index = 0,
  hoverLift = -6,
  hoverScale = 1,
  className = '',
  children,
}: {
  as?: 'div' | 'article' | 'section';
  index?: number;
  hoverLift?: number;
  hoverScale?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const shared = {
    className: className || undefined,
    initial: reduced ? false : { opacity: 0, y: 22, scale: 0.985 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, amount: 0.08 },
    transition: {
      duration: 0.46,
      delay: Math.min(index, 7) * 0.055,
      ease: cardEase,
    },
    whileHover:
      reduced || hoverLift === 0
        ? undefined
        : {
            y: hoverLift,
            scale: hoverScale,
            transition: { type: 'spring' as const, stiffness: 360, damping: 24 },
          },
    whileTap: reduced || hoverLift === 0 ? undefined : { scale: 0.988 },
  };

  if (as === 'article') return <motion.article {...shared}>{children}</motion.article>;
  if (as === 'section') return <motion.section {...shared}>{children}</motion.section>;
  return <motion.div {...shared}>{children}</motion.div>;
}

/** Motion wrapper for interactive anchor cards (e.g. YouTube and Google Drive documentation). */
export function MotionLinkCard({
  index = 0,
  hoverLift = -5,
  className = '',
  href,
  target,
  rel,
  children,
}: {
  index?: number;
  hoverLift?: number;
  className?: string;
  href: string;
  target?: string;
  rel?: string;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.a
      className={className || undefined}
      href={href}
      target={target}
      rel={rel}
      initial={reduced ? false : { opacity: 0, y: 22, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.46,
        delay: Math.min(index, 7) * 0.055,
        ease: cardEase,
      }}
      whileHover={
        reduced
          ? undefined
          : {
              y: hoverLift,
              transition: { type: 'spring' as const, stiffness: 360, damping: 24 },
            }
      }
      whileTap={reduced ? undefined : { scale: 0.988 }}
    >
      {children}
    </motion.a>
  );
}

/** Subtle scroll entrance wrapper for sections and banners. */
export function MotionReveal({
  index = 0,
  y = 18,
  className = '',
  children,
}: {
  index?: number;
  y?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className || undefined}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index, 6) * 0.055,
        ease: cardEase,
      }}
    >
      {children}
    </motion.div>
  );
}
