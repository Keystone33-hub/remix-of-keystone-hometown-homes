/**
 * Site motion: header hide/show, scroll reveals, photo wipes, parallax and
 * count-ups. Mirrors keystone-site/js/motion.js. Returns a cleanup function.
 * Everything except the header behaviour is skipped for reduced motion.
 */
const FADE =
  ".section-head, .card, .why-item, .quote, .bio, .steps li, .cta-band, .form-card, .placeholder-box, .coupon, .tags, .marquee, .qa, .answer-box, .fact-list";
const WIPE = ".avatar, .team-banner, .photo-frame";

const scope = (sel: string) => "main " + sel.split(", ").join(", main ");

function countUp(el: HTMLElement) {
  const to = parseInt(el.dataset["to"] ?? "0", 10);
  const from = parseInt(el.dataset["from"] ?? "0", 10);
  let start: number | null = null;
  const step = (t: number) => {
    if (start === null) start = t;
    const k = Math.min(1, (t - start) / 1600);
    el.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initMotion(): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector<HTMLElement>(".site-header");
  const hero = document.querySelector<HTMLElement>("main .hero");
  const parallax = Array.from(
    document.querySelectorAll<HTMLElement>(scope(".team-banner img, .photo-frame img")),
  );
  let lastY = window.scrollY;
  let ticking = false;

  const frame = () => {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    if (header) {
      header.classList.toggle("is-scrolled", y > 10);
      const menuOpen = !!document.querySelector(".site-nav.open");
      if (y > lastY && y > 480 && !menuOpen) header.classList.add("is-hidden");
      else if (y < lastY - 4 || y < 480) header.classList.remove("is-hidden");
    }
    lastY = y;
    if (reduce) return;
    if (hero && y < vh * 1.3) hero.style.setProperty("--py", (y * 0.3).toFixed(1) + "px");
    for (const img of parallax) {
      if (!img.parentElement) continue; // photo replaced by its placeholder
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      img.style.transform = `translate3d(0,${(p * -48).toFixed(1)}px,0) scale(1.14)`;
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(frame);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  frame();

  let io: IntersectionObserver | null = null;
  if (!reduce && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          en.target.classList.add("is-visible");
          en.target.querySelectorAll<HTMLElement>(".count").forEach(countUp);
          observer.unobserve(en.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );
    io = observer;
    const arm = (sel: string, cls: string) => {
      document.querySelectorAll<HTMLElement>(scope(sel)).forEach((el) => {
        if (
          el.closest(".hero") ||
          el.classList.contains("reveal") ||
          el.classList.contains("reveal-wipe")
        )
          return;
        if (el.getBoundingClientRect().top <= window.innerHeight) return;
        const sibs = Array.from(el.parentElement?.children ?? []).filter(
          (c) => c.className === el.className,
        );
        const i = sibs.indexOf(el);
        if (i > 0) el.style.transitionDelay = (Math.min(i, 5) * 0.11).toFixed(2) + "s";
        el.classList.add(cls);
        observer.observe(el);
      });
    };
    arm(WIPE, "reveal-wipe");
    arm(FADE, "reveal");
  }

  return () => {
    window.removeEventListener("scroll", onScroll);
    io?.disconnect();
    header?.classList.remove("is-hidden");
  };
}
