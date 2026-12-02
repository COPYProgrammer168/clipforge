"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export function SiteAnimations() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splits: Array<ReturnType<typeof SplitText.create>> = [];

        gsap.utils.toArray<HTMLElement>("[data-hero-title]").forEach((title) => {
          gsap.set(title, { opacity: 1 });
          splits.push(
            SplitText.create(title, {
              type: "lines, words",
              mask: "lines",
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.words, {
                  yPercent: 110,
                  duration: 0.9,
                  ease: "power4.out",
                  stagger: 0.05,
                });
              },
            })
          );
        });

        ScrollTrigger.batch("[data-reveal]", {
          start: "top 88%",
          once: true,
          onEnter: (elements) => {
            elements.forEach((element) => {
              const el = element as HTMLElement;
              const delay = Number(el.dataset.delay ?? 0) / 1000;
              gsap.fromTo(
                el,
                { autoAlpha: 0, y: 24 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.7,
                  delay,
                  ease: "power3.out",
                  overwrite: true,
                }
              );
            });
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.to(el, {
            yPercent: -12,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("[data-parallax-section]") ?? el,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        });

        document.fonts?.ready
          .then(() => ScrollTrigger.refresh())
          .catch(() => undefined);

        return () => splits.forEach((split) => split.revert());
      });

      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return null;
}
