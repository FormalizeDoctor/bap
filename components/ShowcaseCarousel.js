import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { smoothTransition, softTransition } from '../lib/motion';
import styles from '../styles/Home.module.scss';

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: smoothTransition },
  exit: { opacity: 0, transition: softTransition },
};

export default function ShowcaseCarousel({ slides, interval = 6500 }) {
  const [active, setActive] = useState(0);
  const slideCount = slides?.length ?? 0;

  // Auto-advance slides unless only one is provided.
  useEffect(() => {
    if (slideCount < 2) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slideCount);
    }, interval);

    return () => clearInterval(timer);
  }, [slideCount, interval]);

  useEffect(() => {
    if (active >= slideCount) {
      setActive(0);
    }
  }, [active, slideCount]);

  if (!slideCount) {
    return null;
  }

  const slide = slides[active];
  const key = slide.id || slide.media?.src || slide.title;

  return (
    <div className={styles.carousel} aria-roledescription="carousel">
      <div className={styles.carousel__media} aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div key={key} className={styles.carousel__frame} {...fade}>
            {slide.media?.type === 'video' ? (
              <video
                className={styles.carousel__video}
                autoPlay
                muted
                loop
                playsInline
                poster={slide.media.poster}
              >
                <source src={slide.media.src} type="video/mp4" />
              </video>
            ) : (
              <img className={styles.carousel__image} src={slide.media?.src} alt="" />
            )}
            <div className={styles.carousel__overlay} />
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={`${key}-content`} className={styles.carousel__content} {...fade}>
          {slide.eyebrow ? <span className={styles.carousel__eyebrow}>{slide.eyebrow}</span> : null}
          <h3 className={styles.carousel__title}>{slide.title}</h3>
          <p className={styles.carousel__body}>{slide.body}</p>
        </motion.div>
      </AnimatePresence>

      <div className={styles.carousel__nav} role="tablist" aria-label="Showcase slides">
        {slides.map((item, index) => (
          <button
            key={item.id || item.title}
            type="button"
            className={`${styles.carousel__dot} ${index === active ? styles['carousel__dot--active'] : ''}`}
            aria-label={`Show ${item.title}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
