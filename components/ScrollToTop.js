import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { smoothTransition, softTransition } from '../lib/motion';
import styles from '../styles/ScrollToTop.module.scss';

export default function ScrollToTop() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const hasEntered = useRef(false);
  const triggerTop = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    setIsVisible(false);
    hasEntered.current = false;

    const sections = Array.from(document.querySelectorAll('[data-scroll-section]'));
    const triggerSection = sections[1];

    const updateTrigger = () => {
      if (triggerSection) {
        triggerTop.current = triggerSection.getBoundingClientRect().top + window.scrollY;
      } else {
        triggerTop.current = window.innerHeight * 0.7;
      }
    };

    updateTrigger();

    const resetIfAbove = () => {
      if (window.scrollY < triggerTop.current - 1 && hasEntered.current) {
        hasEntered.current = false;
        setIsVisible(false);
      }
    };

    let observer;
    if (triggerSection) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            hasEntered.current = true;
            setIsVisible(true);
          } else {
            resetIfAbove();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(triggerSection);
    }

    const onScroll = () => {
      if (!triggerSection && window.scrollY >= triggerTop.current) {
        setIsVisible(true);
      } else {
        resetIfAbove();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateTrigger);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateTrigger);
      if (observer) observer.disconnect();
    };
  }, [router.asPath]);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.button
          type="button"
          className={styles.button}
          aria-label="Scroll to top"
          onClick={handleClick}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: smoothTransition }}
          exit={{ opacity: 0, y: 12, transition: softTransition }}
        >
          <span className={styles.label}>Top</span>
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
