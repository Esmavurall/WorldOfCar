import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return;
  }

  const heroContent = document.getElementById('hero-content');
  if (heroContent) {
    gsap.to(heroContent, {
      scrollTrigger: {
        trigger: '#hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8
      },
      y: -100,
      opacity: 0,
      scale: 0.95
    });
  }

  const speedoVal = document.getElementById('speedo-value');
  if (speedoVal) {
    gsap.to(speedoVal, {
      scrollTrigger: {
        trigger: '#hero-section',
        start: 'top top',
        end: '50% top',
        scrub: 1
      },
      innerText: 280,
      snap: { innerText: 1 },
      duration: 1
    });
  }

  const iconicCards = document.querySelectorAll('.iconic-car-card');
  if (iconicCards.length > 0) {
    iconicCards.forEach((card) => {
      gsap.fromTo(
        card,
        {
          scale: 0.85,
          opacity: 0,
          y: 80,
          rotationX: 10
        },
        {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.5,
            toggleActions: 'play none none reverse'
          },
          scale: 1,
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1,
          ease: 'power3.out'
        }
      );
    });
  }

  const timelineFill = document.getElementById('timeline-progress-bar');
  const timelineSection = document.getElementById('history-timeline-section');
  if (timelineFill && timelineSection) {
    gsap.to(timelineFill, {
      scrollTrigger: {
        trigger: timelineSection,
        start: 'top 60%',
        end: 'bottom 80%',
        scrub: 0.3
      },
      height: '100%',
      ease: 'none'
    });
  }

  const statNumbers = document.querySelectorAll('.stat-counter');
  if (statNumbers.length > 0) {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target') || '0', 10);
      gsap.to(stat, {
        scrollTrigger: {
          trigger: stat,
          start: 'top 90%',
          once: true
        },
        innerText: target,
        snap: { innerText: 1 },
        duration: 2.2,
        ease: 'power2.out'
      });
    });
  }
}
