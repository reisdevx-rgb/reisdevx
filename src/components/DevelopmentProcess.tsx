import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Code2, Globe2, Layers3, Monitor, Smartphone, Target, LayoutTemplate, ShieldCheck } from "lucide-react";
import "./DevelopmentProcess.css";

const steps = [
  { title: "Descoberta", text: "Entendemos seus objetivos, público-alvo e necessidades para criar uma solução alinhada ao seu negócio.", icon: Target, status: "Briefing do projeto" },
  { title: "Planejamento", text: "Estruturamos a estratégia, o design e a arquitetura do projeto para garantir eficiência e resultados.", icon: Layers3, status: "Estrutura e wireframe" },
  { title: "Desenvolvimento", text: "Transformamos a ideia em uma experiência digital moderna, rápida e responsiva.", icon: Code2, status: "Interface e código" },
  { title: "Refinamento", text: "Realizamos ajustes, otimizações e testes para garantir qualidade máxima.", icon: ShieldCheck, status: "Ajustes e validação" },
  { title: "Entrega", text: "Publicamos o projeto e oferecemos suporte para que tudo funcione perfeitamente.", icon: Globe2, status: "Publicação" },
];

function SitePreview() {
  return (
    <div className="rdxp-site">
      <div className="rdxp-site-nav">
        <span className="rdxp-skeleton rdxp-site-logo">forma<span>.</span></span>
        <div className="rdxp-site-navlinks"><span>Início</span><span>Sobre</span><span>Contato</span></div>
      </div>
      <div className="rdxp-site-hero">
        <div className="rdxp-site-copy">
          <span className="rdxp-site-kicker">DESIGN & ESTRATÉGIA</span>
          <strong>Ideias que<br/>ganham forma.</strong>
          <span className="rdxp-site-description">Uma nova perspectiva para sua marca.</span>
          <span className="rdxp-site-button">Conheça <ArrowUpRight size={11}/></span>
        </div>
        <div className="rdxp-site-picture"><div className="rdxp-wireframe-cross"/></div>
      </div>
      <div className="rdxp-site-features">
        {["Estratégia", "Identidade", "Experiência"].map((t,i) => <div key={t}><span>0{i+1}</span><strong>{t}</strong><i/></div>)}
      </div>
    </div>
  );
}

export function DevelopmentProcess() {
  const root = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const section = root.current;
    const timeline = list.current;
    if (!section || !timeline) return;

    const items = Array.from(timeline.children) as HTMLElement[];
    const small = window.matchMedia("(max-width: 900px)");
    const supportsSticky = typeof CSS !== "undefined" && CSS.supports("position", "sticky");
    let frame = 0;
    let current = -1;
    // The bar eases toward wherever the scroll says it should be. Writing the
    // raw scroll value straight into the CSS variable made it jump with the
    // wheel, which is what read as a stiff animation.
    let shown = 0;
    let target = 0;
    let glideFrame = 0;
    let glideLast = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight || document.documentElement.clientHeight;
      const visualHeight = visual.current?.getBoundingClientRect().height ?? 240;
      const anchor = small.matches
        ? Math.min(height - 55, 84 + visualHeight + (height - 84 - visualHeight) * 0.48)
        : height * 0.54;

      const centers = items.map((item) => {
        const rect = item.getBoundingClientRect();
        return rect.top + rect.height / 2;
      }).filter(Number.isFinite);

      if (!centers.length) return;

      const next = centers.reduce(
        (best, value, index) =>
          Math.abs(value - anchor) < Math.abs(centers[best] - anchor) ? index : best,
        0,
      );
      const first = centers[0];
      const last = centers[centers.length - 1];
      target = Math.max(0, Math.min(1, (anchor - first) / Math.max(1, last - first)));

      // Keep scroll-linked stages active regardless of OS reduced-motion preference.
      // That preference changes transition intensity in CSS, not the interaction itself.
      section.dataset.static = supportsSticky ? "false" : "true";
      if (next !== current) {
        current = next;
        setStage(next);
      }
    };

    const glide = (now: number) => {
      const dt = glideLast ? Math.min((now - glideLast) / 16.67, 4) : 1;
      glideLast = now;
      shown += (target - shown) * (1 - Math.pow(1 - 0.09, dt));
      if (Math.abs(target - shown) < 0.0008) {
        shown = target;
        section.style.setProperty("--rdxp-progress", String(shown));
        glideFrame = 0;
        glideLast = 0;
        return;
      }
      section.style.setProperty("--rdxp-progress", shown.toFixed(4));
      glideFrame = window.requestAnimationFrame(glide);
    };

    const queue = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
      if (!glideFrame) glideFrame = window.requestAnimationFrame(glide);
    };

    window.addEventListener("scroll", queue, { passive: true });
    // Capture scroll events from nested scrolling containers used by previews/layout shells.
    document.addEventListener("scroll", queue, { passive: true, capture: true });
    window.addEventListener("resize", queue, { passive: true });
    small.addEventListener("change", queue);

    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(queue)
      : null;
    resizeObserver?.observe(section);
    items.forEach((item) => resizeObserver?.observe(item));

    update();

    return () => {
      window.removeEventListener("scroll", queue);
      document.removeEventListener("scroll", queue, true);
      window.removeEventListener("resize", queue);
      small.removeEventListener("change", queue);
      resizeObserver?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      if (glideFrame) window.cancelAnimationFrame(glideFrame);
    };
  }, []);

  return (
    <section ref={root} className="rdxp" aria-labelledby="rdxp-title" data-stage={stage}>
      <div className="rdxp-inner">
        <header className="rdxp-heading">
          <span className="rdxp-eyebrow">Nosso processo</span>
          <h2 id="rdxp-title">Da ideia à <span>realidade digital.</span></h2>
          <p>Conheça cada etapa de como transformamos sua visão em um projeto digital.</p>
        </header>
        <div className="rdxp-layout">
          <ol ref={list} className="rdxp-steps" aria-label="Etapas de desenvolvimento">
            {steps.map((step,i) => (
              <li key={step.title} className="rdxp-step" aria-current={i===stage ? "step" : undefined}>
                <div className="rdxp-step-card">
                  <span className="rdxp-step-marker" aria-hidden="true">{i < stage ? <Check size={15}/> : String(i+1).padStart(2,"0")}</span>
                  <div className="rdxp-step-content">
                    <span className="rdxp-step-count">ETAPA {String(i+1).padStart(2,"0")}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div ref={visual} className="rdxp-visual" aria-hidden="true">
            <div className="rdxp-visual-label"><span><span className="rdxp-live-dot"/> Construção de um site</span><span>0{stage+1} / 05</span></div>
            <div className="rdxp-browser">
              <div className="rdxp-browser-bar"><div className="rdxp-window-dots"><i/><i/><i/></div><div className="rdxp-address"><Globe2 size={13}/> projeto.exemplo</div><Monitor size={15}/></div>
              <div className="rdxp-browser-body">
                <SitePreview/>
                <div className="rdxp-brief">
                  <div className="rdxp-brief-title"><Target size={23}/><div><strong>Briefing</strong><small>Estratégia do projeto</small></div></div>
                  {["Objetivos do negócio","Público-alvo","Identidade visual","Funcionalidades"].map((t,i)=><div className="rdxp-brief-row" key={t}><span className="rdxp-brief-check">{i<3?<Check size={14}/>:<span/>}</span><span>{t}</span></div>)}
                </div>
                <div className="rdxp-code">
                  <div className="rdxp-code-title"><Code2 size={14}/> index.tsx</div>
                  <div><span className="rdxp-code-purple">export function</span> Home() &#123;</div>
                  <div>&nbsp; <span className="rdxp-code-purple">return</span> (</div>
                  <div>&nbsp;&nbsp; &lt;<span className="rdxp-code-blue">Hero</span> /&gt;</div>
                  <div>&nbsp;&nbsp; &lt;<span className="rdxp-code-blue">Services</span> /&gt;</div>
                  <div>&nbsp; );</div><div>&#125;</div>
                </div>
                <div className="rdxp-mobile-preview"><div className="rdxp-mobile-notch"/><span>forma<span>.</span></span><div className="rdxp-mobile-art"/><strong>Ideias que<br/>ganham forma.</strong><i/><i/></div>
                <div className="rdxp-published"><span className="rdxp-published-icon"><Check size={20}/></span><div><strong>Site publicado</strong><small>Pronto para o mundo digital</small></div><Globe2 size={18}/></div>
              </div>
            </div>
            <div className="rdxp-visual-footer">
              <span>{steps[stage].status}</span>
              <div className="rdxp-progress"><i/></div>
              <span className="rdxp-device-icons"><Monitor size={15}/><Smartphone size={13}/></span>
            </div>
            <p className="rdxp-demo-note"><LayoutTemplate size={12}/> Demonstração ilustrativa do desenvolvimento</p>
          </div>
        </div>
      </div>
    </section>
  );
}
