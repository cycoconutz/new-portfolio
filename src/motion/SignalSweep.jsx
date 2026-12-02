import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "./gsap";

/* The signal-sweep: the home page's OUT ports light up, a red cable sweeps
   across the viewport and resolves into the Work Catalog. One provider owns
   the overlay and the timing, so every link into /work shares it. */

const SweepContext = createContext(null);

export function useSignalSweep() {
  const ctx = useContext(SweepContext);
  if (!ctx) throw new Error("useSignalSweep must be used within SignalSweepProvider");
  return ctx;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Prefer the strip's ports when they are on screen; otherwise the nav item. */
function pulseTargets() {
  const ports = Array.from(document.querySelectorAll(".route .port"));
  const visible = ports.filter((el) => {
    const rect = el.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight;
  });
  if (visible.length) return visible;
  return Array.from(document.querySelectorAll('.nav-links a[href="/work"]'));
}

/* Wait for the Catalog index to mount, but never hold the cover too long. */
function whenCatalogReady(done) {
  const start = performance.now();
  const tick = () => {
    if (document.querySelector(".catalog .tile") || performance.now() - start > 1000) {
      done();
      return;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function SignalSweepProvider({ children }) {
  const navigate = useNavigate();
  const overlayRef = useRef(null);
  const fillRef = useRef(null);
  const wireRef = useRef(null);
  const pathRef = useRef(null);
  const running = useRef(false);
  const timeline = useRef(null);
  const release = useRef(null);
  const pulseEls = useRef([]);
  const alive = useRef(true);
  const [phase, setPhase] = useState("idle");

  const reset = useCallback(() => {
    release.current?.kill();
    release.current = null;
    const overlay = overlayRef.current;
    const fill = fillRef.current;
    const wire = wireRef.current;
    const path = pathRef.current;
    gsap.killTweensOf([fill, wire, path, ...pulseEls.current].filter(Boolean));
    [fill, wire, path].forEach((el) => {
      if (el) gsap.set(el, { clearProps: "all" });
    });
    // The pulse animates inline colour on the ports; put it back by hand,
    // because those elements outlive the overlay.
    pulseEls.current.forEach((el) => {
      el.style.color = "";
      el.style.textShadow = "";
    });
    pulseEls.current = [];
    if (overlay) {
      overlay.dataset.active = "false";
      overlay.dataset.cover = "false";
    }
    running.current = false;
    setPhase("idle");
  }, []);

  useEffect(
    () => () => {
      alive.current = false;
      timeline.current?.kill();
      timeline.current = null;
      release.current?.kill();
      release.current = null;
      gsap.killTweensOf(
        [fillRef.current, wireRef.current, pathRef.current, ...pulseEls.current].filter(Boolean)
      );
      pulseEls.current.forEach((el) => {
        el.style.color = "";
        el.style.textShadow = "";
      });
      pulseEls.current = [];
      if (overlayRef.current) {
        overlayRef.current.dataset.active = "false";
        overlayRef.current.dataset.cover = "false";
      }
      running.current = false;
    },
    []
  );

  const sweep = useCallback(
    (event, to = "/work") => {
      // Modifier and non-left clicks belong to the browser (new tab, download).
      if (
        event &&
        (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      ) {
        return;
      }
      // Swallow repeated clicks while a sweep is already running.
      if (running.current) {
        event?.preventDefault();
        return;
      }
      event?.preventDefault();
      running.current = true;

      const overlay = overlayRef.current;
      const fill = fillRef.current;
      const wire = wireRef.current;
      const path = pathRef.current;
      if (!overlay || !fill || !wire || !path) {
        running.current = false;
        navigate(to, { state: { sweep: true } });
        return;
      }

      overlay.dataset.active = "true";
      overlay.dataset.cover = "true";

      if (prefersReducedMotion()) {
        // No sweep: cover for a 150 ms fade, then get out of the way.
        gsap.set(wire, { opacity: 0 });
        gsap.set(fill, { clipPath: "none", opacity: 0.9 });
        overlay.dataset.cover = "false";
        navigate(to);
        gsap.to(fill, { opacity: 0, duration: 0.15, ease: "power1.out", onComplete: reset });
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      // A click from the keyboard carries no coordinates (detail 0, x/y 0), so
      // start the cable at the centre of the link that was activated.
      const target = event?.currentTarget;
      const rect =
        target instanceof Element ? target.getBoundingClientRect() : null;
      const keyboard = !event || event.detail === 0 || (event.clientX === 0 && event.clientY === 0);
      const x = !keyboard
        ? event.clientX
        : rect
          ? Math.round(rect.left + rect.width / 2)
          : Math.round(w / 2);
      const y = !keyboard
        ? event.clientY
        : rect
          ? Math.round(rect.top + rect.height / 2)
          : Math.round(h / 2);
      const rise = y < h * 0.5 ? -1 : 1;
      const toward = x > w / 2 ? -1 : 1;
      const endX = toward === 1 ? w + 60 : -60;
      const endY = Math.min(h - 40, Math.max(40, y + rise * h * 0.18));
      const d = `M ${x} ${y} C ${x + toward * w * 0.22} ${y - rise * h * 0.1}, ${
        x + toward * w * 0.4
      } ${endY + rise * h * 0.08}, ${x + toward * w * 0.58} ${endY} S ${
        x + toward * w * 0.82
      } ${endY - rise * h * 0.06}, ${endX} ${endY}`;
      path.setAttribute("d", d);
      const length = path.getTotalLength();
      const radius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 80;

      gsap.set(fill, { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 1 });
      gsap.set(wire, { opacity: 1 });
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      const targets = pulseTargets();
      pulseEls.current = targets;
      timeline.current?.kill();
      const tl = gsap.timeline();
      timeline.current = tl;

      // 1. ports pulse amber, about 150 ms.
      tl.to(
        targets,
        {
          color: "#f0a020",
          textShadow: "0 0 12px rgba(240, 160, 32, 0.9)",
          duration: 0.07,
          yoyo: true,
          repeat: 1,
          ease: "none",
          clearProps: "color,textShadow",
        },
        0
      );

      // 2. the cable draws, then the pane fills the screen, about 500 ms.
      tl.to(path, { strokeDashoffset: 0, duration: 0.2, ease: "power1.inOut" }, 0.1);
      tl.fromTo(
        fill,
        { clipPath: `circle(0px at ${x}px ${y}px)` },
        { clipPath: `circle(${radius}px at ${x}px ${y}px)`, duration: 0.3, ease: "power2.in" },
        0.3
      );

      // 3. route change under the cover.
      tl.call(
        () => {
          navigate(to, { state: { sweep: true } });
          setPhase("cover");

          // 4. reveal, then the index tiles plug in (IndexPage watches phase).
          whenCatalogReady(() => {
            if (!alive.current) return;
            overlay.dataset.cover = "false";
            setPhase("reveal");
            gsap.to(fill, { opacity: 0, duration: 0.34, ease: "power1.out" });
            gsap.to(wire, { opacity: 0, duration: 0.2 });
            release.current?.kill();
            release.current = gsap.delayedCall(0.4, reset);
          });
        },
        null,
        0.6
      );
    },
    [navigate, reset]
  );

  const value = useMemo(() => ({ sweep, phase }), [sweep, phase]);

  return (
    <SweepContext.Provider value={value}>
      {children}
      <div className="sweep" ref={overlayRef} data-active="false" data-cover="false" aria-hidden="true">
        <svg className="sweep-wire" ref={wireRef} aria-hidden="true">
          <path ref={pathRef} d="" />
        </svg>
        <div className="sweep-fill" ref={fillRef} />
      </div>
    </SweepContext.Provider>
  );
}
