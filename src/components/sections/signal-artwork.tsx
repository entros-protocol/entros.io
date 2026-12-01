"use client";

import { useEffect, useRef } from "react";
import styles from "./signal-artwork.module.css";

const callTrace = [
  4, 6, 9, 17, 26, 18, 12, 9, 14, 28, 54, 74, 62, 36, 16, 8,
  11, 24, 58, 89, 80, 52, 29, 22, 38, 64, 51, 32, 19, 10, 6, 4,
];

export function SignalArtwork() {
  const signalPath = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const path = signalPath.current;
    if (!path) return;
    if (typeof IntersectionObserver === "undefined") {
      path.dataset.inView = "";
      return;
    }

    const visibleRatio = 0.6;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || entry.intersectionRatio < visibleRatio) return;
      path.dataset.inView = "";
      observer.disconnect();
    }, { threshold: visibleRatio });
    observer.observe(path);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={styles.artwork}>
      <div ref={signalPath} className={styles.signalPath} aria-hidden="true">
        <div className={styles.input}>
          <div className={styles.waveform}>
            {callTrace.map((amplitude, index) => (
              <span key={index} className={styles.sample} style={{ height: `${amplitude}%` }} />
            ))}
          </div>
          <div className={styles.signal} data-hero-signal />
        </div>

        <div className={styles.gate}>
          <span className={styles.gateFace} />
          <span className={styles.gateContact} />
        </div>

        <div className={styles.output}>
          <span className={styles.stop} />
          <span className={styles.lock} data-hero-hold />
        </div>
      </div>

      <figcaption className={styles.caption}>
        <span className="sr-only">Example of the planned firewall.</span>
        <span className={styles.label}>Live call</span>
        <div className={styles.request}>
          <span className={styles.label}>Account reset</span>
          <span className={styles.state}>Approval required</span>
        </div>
      </figcaption>
    </figure>
  );
}
