import {useEffect, useRef} from 'react';
import {DURATION, FPS, FRAME_COUNT, createFrameStore, type FrameSet, type FrameSource} from '../lib/frames';
import {clamp, range} from '../lib/math';
import {onFrame} from '../lib/scroll';
import {CARDS, HERO_OUT, OUTRO_IN, REMAP, cardAmount, focalAt, holdAmount} from '../lib/timeline';
import {products} from '../content';
import {HeroCopy} from './HeroCopy';
import {ProductCard} from './ProductCard';
import {Outro} from './Outro';
import {ChapterRail} from './ChapterRail';

/** Frames the preloader waits for before lifting (coarse spread across the film). */
const READY_AT = 24;

type Props = {onProgress: (loaded: number) => void};

export function Stage({onProgress}: Props) {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const outroRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = root.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d', {alpha: false, desynchronized: true}) ?? canvas.getContext('2d', {alpha: false})!;

    const mobile = () => window.innerWidth < 768;
    const set: FrameSet = mobile() ? 'm' : 'd';
    const holds = [0, 5, 10, 15, DURATION].map((s) => Math.round(s * FPS));

    let dirty = true;
    const store = createFrameStore(
      set,
      holds,
      (loaded) => {
        if (loaded <= READY_AT + 1) onProgress(Math.min(1, loaded / READY_AT));
      },
      () => {
        dirty = true;
      },
    );

    // ---- cached DOM nodes & layout metrics (ZERO per-frame reflows!) ----
    let W = 0;
    let H = 0;
    let dpr = 1;
    let isMob = mobile();
    let secTop = 0;
    let secHeight = 1;
    let secSpan = 1;
    const cardW = [0, 0, 0];
    const cardH = [0, 0, 0];

    const heroNodes = Array.from(heroRef.current?.querySelectorAll<HTMLElement>('[data-out]') ?? []);
    const outroLines = Array.from(outroRef.current?.querySelectorAll<HTMLElement>('[data-line]') ?? []);
    const railChNodes = Array.from(railRef.current?.querySelectorAll<HTMLElement>('[data-ch]') ?? []);
    const cardKNodes = cardRefs.current.map((el) => Array.from(el?.querySelectorAll<HTMLElement>('[data-k]') ?? []));

    const measure = () => {
      isMob = mobile();
      // Cap DPR at 1.25 so we never waste GPU upscaling past the source 1600px frames.
      dpr = Math.min(1.25, window.devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';

      const rect = section.getBoundingClientRect();
      secTop = rect.top + window.scrollY;
      secHeight = section.offsetHeight;
      secSpan = Math.max(1, secHeight - window.innerHeight);

      cardRefs.current.forEach((el, i) => {
        cardW[i] = el?.offsetWidth || W * 0.42;
        cardH[i] = el?.offsetHeight || H * 0.66;
      });
      cardE.fill(-1);
      dirty = true;
    };

    const draw = (
      img: FrameSource,
      rx: number,
      ry: number,
      rw: number,
      rh: number,
      fx: number,
      fy: number,
      zoom: number,
    ) => {
      const iw = 'naturalWidth' in img ? img.naturalWidth : img.width;
      const ih = 'naturalHeight' in img ? img.naturalHeight : img.height;
      const s = Math.max(rw / iw, rh / ih) * zoom;
      const vw = rw / s;
      const vh = rh / s;
      const sx = clamp(fx * iw - vw / 2, 0, iw - vw);
      const sy = clamp(fy * ih - vh / 2, 0, ih - vh);
      ctx.drawImage(img, sx, sy, vw, vh, rx, ry, rw, rh);
    };

    // ---- per-frame state ------------------------------------------------
    let playhead = 0;
    let last = performance.now();
    let lastKey = '';
    let lastPrefetch = -1;
    const cardE = [0, 0, 0];
    let heroK = -1;
    let outroK = -1;
    let railState = '';
    let lastChapter = -2;

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(canvas);

    const styleCard = (idx: number, e: number, side: 'left' | 'right') => {
      const el = cardRefs.current[idx];
      if (!el) return;
      const off = (1 - e) * 100;
      el.style.transform = isMob
        ? `translate3d(0, ${off.toFixed(2)}%, 0)`
        : `translate3d(${(side === 'left' ? -off : off).toFixed(2)}%, 0, 0)`;
      el.style.visibility = e < 0.002 ? 'hidden' : 'visible';
      el.style.pointerEvents = e > 0.6 ? 'auto' : 'none';
      const nodes = cardKNodes[idx];
      for (let i = 0; i < nodes.length; i++) {
        const t = clamp((e - 0.3 - i * 0.06) / 0.45);
        const n = nodes[i];
        n.style.opacity = t.toFixed(3);
        n.style.transform = `translate3d(0, ${((1 - t) * 22).toFixed(1)}px, 0)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const sy = window.scrollY;
      const u = clamp((sy - secTop) / secSpan);
      const onScreen = sy + H > secTop - 80 && sy < secTop + secHeight + 80;

      // Playhead chases the remapped target crisply (zero sluggish feel).
      const target = REMAP.at(u);
      const diff = target - playhead;
      const step = Math.max(1.8, Math.abs(diff) * 4.5) * dt;
      playhead = Math.abs(diff) <= step ? target : playhead + Math.sign(diff) * step;

      // Cards
      let active = -1;
      let activeE = 0;
      for (let i = 0; i < CARDS.length; i++) {
        const w = CARDS[i];
        const e = cardAmount(u, w);
        if (Math.abs(e - cardE[i]) > 0.0005) {
          cardE[i] = e;
          styleCard(i, e, w.side);
          dirty = true;
        }
        if (e > activeE) {
          activeE = e;
          active = i;
        }
      }

      // Hero copy fades & lifts cleanly on GPU (zero per-frame CSS blur rasterization!)
      const hk = range(u, HERO_OUT[0], HERO_OUT[1]);
      if (Math.abs(hk - heroK) > 0.0005) {
        heroK = hk;
        const stagger = 0.4 / Math.max(1, heroNodes.length - 1);
        for (let i = 0; i < heroNodes.length; i++) {
          const k = clamp((hk - i * stagger) / 0.6);
          const n = heroNodes[i];
          n.style.opacity = (1 - k).toFixed(3);
          n.style.transform = `translate3d(0, ${(-k * 28).toFixed(1)}px, 0) scale(${(1 - k * 0.03).toFixed(4)})`;
        }
        if (heroRef.current) heroRef.current.style.visibility = hk >= 1 ? 'hidden' : 'visible';
      }

      // Outro lines rise out of their masks.
      const ok = range(u, OUTRO_IN[0], OUTRO_IN[1]);
      if (Math.abs(ok - outroK) > 0.0005 && outroRef.current) {
        outroK = ok;
        outroRef.current.style.visibility = ok <= 0 ? 'hidden' : 'visible';
        for (let i = 0; i < outroLines.length; i++) {
          const t = clamp((ok - i * 0.18) / 0.7);
          const e = 1 - Math.pow(1 - t, 3);
          outroLines[i].style.transform = `translate3d(0, ${((1 - e) * 110).toFixed(2)}%, 0)`;
        }
        dirty = true;
      }

      // Chapter rail
      const chapter = u < 0.12 || u > 0.9 ? -1 : u < 0.39 ? 0 : u < 0.63 ? 1 : 2;
      const fill = range(u, 0.12, 0.88);
      const rs = `${chapter}|${fill.toFixed(3)}`;
      if (rs !== railState && railRef.current) {
        railState = rs;
        const rail = railRef.current;
        rail.style.opacity = chapter < 0 ? '0' : '1';
        rail.style.setProperty('--fill', fill.toFixed(4));
        if (chapter !== lastChapter) {
          lastChapter = chapter;
          for (let i = 0; i < railChNodes.length; i++) {
            railChNodes[i].toggleAttribute('data-on', i === chapter);
          }
        }
      }

      if (!onScreen || !W) return;

      const frameIndex = clamp(Math.round(playhead * FPS), 0, FRAME_COUNT - 1);
      if (Math.abs(frameIndex - lastPrefetch) >= 3) {
        lastPrefetch = frameIndex;
        store.prefetchAround(frameIndex);
      }

      const hold = active >= 0 ? holdAmount(u, CARDS[active]) : 0;
      const zoom = 1 + 0.06 * activeE + 0.035 * hold * activeE;
      const key = `${frameIndex}|${active}|${activeE.toFixed(3)}|${ok.toFixed(3)}|${zoom.toFixed(4)}`;
      if (!dirty && key === lastKey) return;
      lastKey = key;
      dirty = false;

      const img = store.getNearest(frameIndex);
      if (!img) return;

      let rx = 0;
      let ry = 0;
      let rw = W;
      let rh = H;
      if (active >= 0) {
        if (isMob) {
          rh = H - cardH[active] * activeE;
        } else {
          const cw = cardW[active] * activeE;
          rw = W - cw;
          if (CARDS[active].side === 'left') rx = cw;
        }
      }

      const [fx, fy] = focalAt(playhead);
      draw(img, rx, ry, rw, rh, fx, fy, zoom);

      if (ok > 0) {
        ctx.fillStyle = `rgba(6,8,9,${(ok * 0.5).toFixed(3)})`;
        ctx.fillRect(0, 0, W, H);
      }
    };

    const off = onFrame(tick);
    window.addEventListener('resize', measure);
    return () => {
      off();
      store.destroy();
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [onProgress]);

  return (
    <section ref={root} id="film" aria-label="The Deep End — film" className="relative h-[1500svh] max-md:h-[1300svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-ink">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgb(6_8_9/0.55))]"
        />
        <HeroCopy ref={heroRef} />
        <Outro ref={outroRef} />
        {products.map((p, i) => (
          <ProductCard
            key={p.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            product={p}
            side={CARDS[i].side}
          />
        ))}
        <ChapterRail ref={railRef} />
      </div>
    </section>
  );
}
