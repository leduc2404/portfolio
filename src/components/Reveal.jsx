import { useEffect, useRef, useState } from 'react';

// Hydration-safe & LCP-safe scroll reveal:
// Always renders visible on SSR and initial hydration pass so hero / above-the-fold
// content never blocks LCP or triggers hydration mismatches. Only elements strictly
// below the initial fold opt into gentle entrance motion on client mount.
export default function Reveal({
  as = 'div',
  delay = 0,
  immediate = false,
  className = '',
  style,
  children,
  ...rest
}) {
  const Tag = as;
  const ref = useRef(null);
  const [state, setState] = useState('shown'); // 'shown' | 'pending' | 'in'

  useEffect(() => {
    if (immediate) return undefined;
    const node = ref.current;
    if (
      !node ||
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.98) {
      return undefined;
    }

    let observer = null;
    const frame = window.requestAnimationFrame(() => {
      setState('pending');
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setState('in');
            observer.disconnect();
          }
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
      );
      observer.observe(node);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [immediate]);

  const revealClass =
    state === 'pending'
      ? 'reveal'
      : state === 'in'
        ? 'reveal is-in'
        : 'reveal is-in is-immediate';

  return (
    <Tag
      ref={ref}
      className={`${revealClass}${className ? ` ${className}` : ''}`}
      style={{ '--delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
