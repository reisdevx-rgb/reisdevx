import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowRight, ArrowDown, Check, Smartphone, QrCode, Star, Globe2, MessageCircle, Nfc, Palette, Store, Plus } from "lucide-react";
import { Shell } from "@/components/Shell";
import "./plaquinhas.css";

const title = "Plaquinhas NFC e QR Code para avaliações Google | ReisDevX";
const description = "Plaquinhas de acrílico personalizadas com NFC e QR Code para facilitar avaliações no Google e conectar clientes ao seu negócio. Conheça os modelos ReisDevX.";
const url = "https://reisdevx.com.br/plaquinhas";
export const Route = createFileRoute("/plaquinhas")({
  component: Plaquinhas,
  head: () => ({
    meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:url", content: url }, { property: "og:type", content: "website" }, { property: "og:image", content: "https://reisdevx.com.br/apple-touch-icon.png" }, { property: "og:image:alt", content: "Logotipo ReisDevX" }, { name: "twitter:card", content: "summary" }, { name: "twitter:title", content: title }, { name: "twitter:description", content: description }, { name: "twitter:image", content: "https://reisdevx.com.br/apple-touch-icon.png" }],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Início",item:"https://reisdevx.com.br/"},{"@type":"ListItem",position:2,name:"Plaquinhas NFC",item:url}]}) }],
  }),
});

const whatsapp = (model = "") => "https://wa.me/5573988317569?text=" + encodeURIComponent("Olá, ReisDevX! Gostaria de comprar uma plaquinha de acrílico com NFC e QR Code." + (model ? " Modelo: " + model + "." : ""));
const chapters = [
  { label: "01 / O PRODUTO", title: "Um pequeno detalhe. Uma grande conexão.", text: "Uma plaquinha de acrílico de balcão, com uma arte que convida seu cliente a avaliar a experiência no Google." },
  { label: "02 / APROXIMAÇÃO", title: "Aproxime. Acesse.", text: "Com a tag NFC programada e um celular compatível, a aproximação pode abrir o link de avaliação. Não é preciso instalar um aplicativo específico." },
  { label: "03 / QR CODE", title: "Outra forma de chegar lá.", text: "A câmera do celular pode ler o QR Code e abrir o mesmo destino. Duas formas de acesso em um único produto." },
  { label: "04 / PERSONALIZAÇÃO", title: "Escolha o visual do seu negócio.", text: "Modelos claro e escuro, com o link da sua empresa configurado. Um convite simples para deixar uma avaliação sincera." },
];
const questions = [
  ["O que é NFC?", "É uma tecnologia de comunicação por aproximação. A tag da plaquinha pode armazenar um link que um celular compatível consegue ler."],
  ["Funciona em qualquer celular?", "O NFC depende de um aparelho compatível e das configurações do sistema. Como alternativa, o QR Code pode ser lido pela câmera de muitos celulares."],
  ["O cliente precisa instalar um aplicativo?", "Normalmente não. É possível abrir o link pelo leitor NFC nativo ou pela câmera, conforme o aparelho. Para publicar uma avaliação, o Google pode solicitar login."],
  ["Posso usar o link do meu site?", "Sim. O destino pode ser uma página de avaliações, seu site, catálogo ou outro endereço escolhido para a personalização."],
  ["Como solicito uma plaquinha?", "Escolha o modelo e fale com a ReisDevX pelo WhatsApp. Confirmaremos a personalização, disponibilidade, valor e prazo antes do pedido."],
];

// Decorative, deliberately non-decodable pattern: no encoded address or data.
function DemoQR() {
  return <svg viewBox="0 0 29 29" aria-hidden="true" shapeRendering="crispEdges">
    <rect width="29" height="29" fill="white"/>
    {Array.from({length:529},(_,i)=>{const x=i%23,y=Math.floor(i/23);return ((x*19+y*13+x*y*7)%17)<7 ? <rect key={i} x={x+3} y={y+3} width="1" height="1" fill="#080808"/>:null;})}
    {[ [3,3],[19,3],[3,19] ].map(([x,y])=><g key={x+":"+y}><rect x={x} y={y} width="7" height="7" fill="#fff"/><rect x={x} y={y} width="7" height="7" fill="#000"/><rect x={x+1} y={y+1} width="5" height="5" fill="#fff"/><rect x={x+2} y={y+2} width="3" height="3" fill="#000"/></g>)}
    <rect x="10" y="12" width="9" height="5" fill="#fff"/>
    <text x="14.5" y="15.4" textAnchor="middle" fontSize="2.3" fontWeight="bold" fill="#111" shapeRendering="auto">DEMO</text>
  </svg>;
}

function GoogleMark() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.17l7.73 6C44.4 38.02 46.98 31.87 46.98 24.55z"/><path fill="#FBBC05" d="M10.53 28.59a14.43 14.43 0 0 1 0-9.18l-7.98-6.19A24 24 0 0 0 0 24c0 3.87.92 7.53 2.56 10.78z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.81l-7.73-6c-2.15 1.45-4.92 2.31-8.18 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>;
}

function Plaque({ dark = false }: { dark?: boolean }) {
  return <div className={"nfc-object"+(dark?" nfc-object-dark":"")} aria-hidden="true">
    <div className="nfc-acrylic">
      <div className="nfc-print">
        <div className="nfc-google"><GoogleMark/></div>
        <div className="nfc-stars">★★★★★</div>
        <div className="nfc-print-title">NOS AVALIE NO<strong>GOOGLE</strong></div>
        <div className="nfc-wave"/>
        <div className="nfc-squares"><div><DemoQR/></div><div><div className="nfc-tap-mark"><svg viewBox="0 0 60 38" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"><path d="M5 13Q30-8 55 13M14 23Q30 9 46 23M23 33Q30 26 37 33"/></svg><b>NFC</b></div></div></div>
        <div className="nfc-print-footer">LEIA O QR CODE OU<br/>APROXIME SEU CELULAR</div>
      </div>
    </div>
  </div>;
}

function ScrollProduct() {
  const track=useRef<HTMLDivElement>(null);
  const scene=useRef<HTMLDivElement>(null);
  const [stage,setStage]=useState(0);
  useEffect(()=>{
    const section=track.current, visual=scene.current;
    if(!section||!visual)return;
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf=0, previous=-1;
    // The scene eases toward the scroll position instead of tracking it 1:1, so
    // the plaque turns and lifts on a glide rather than snapping to the wheel.
    let shown=0, target=0, glideRaf=0, glideLast=0;
    const draw=()=>{
      raf=0;
      const rect=section.getBoundingClientRect();
      const travel=Math.max(1,rect.height-visual.offsetHeight-90);
      target=Math.max(0,Math.min(1,(90-rect.top)/travel));
      const next=Math.min(3,Math.floor(target*4));
      if(next!==previous){previous=next;setStage(next);}
    };
    const glide=(now:number)=>{
      const dt=glideLast?Math.min((now-glideLast)/16.67,4):1;
      glideLast=now;
      shown+=(target-shown)*(1-Math.pow(1-0.09,dt));
      const p=shown;
      section.style.setProperty("--nfc-progress",String(p));
      visual.style.setProperty("--spin", (Math.sin(p*Math.PI*2)*22-12)+"deg");
      visual.style.setProperty("--lift", (Math.sin(p*Math.PI)*-14)+"px");
      visual.style.setProperty("--approach", String(Math.max(0,1-Math.abs(p-.38)*6)));
      visual.style.setProperty("--scan", String(Math.max(0,1-Math.abs(p-.65)*6)));
      if(Math.abs(target-shown)<0.0008){
        shown=target;
        section.style.setProperty("--nfc-progress",String(shown));
        glideRaf=0;glideLast=0;return;
      }
      glideRaf=requestAnimationFrame(glide);
    };
    const queue=()=>{if(!raf)raf=requestAnimationFrame(draw);if(!glideRaf)glideRaf=requestAnimationFrame(glide)};
    const sync=()=>{section.dataset.reduced=reduce.matches?"true":"false";queue()};
    window.addEventListener("scroll",queue,{passive:true});
    window.addEventListener("resize",queue,{passive:true});
    reduce.addEventListener("change",sync);
    const observer=new ResizeObserver(queue);observer.observe(section);observer.observe(visual);
    sync();
    return()=>{window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);reduce.removeEventListener("change",sync);observer.disconnect();if(raf)cancelAnimationFrame(raf);if(glideRaf)cancelAnimationFrame(glideRaf)};
  },[]);
  return <section className="nfc-experience" aria-labelledby="nfc-experience-title">
    <div className="nfc-container"><span className="nfc-kicker">TECNOLOGIA POR APROXIMAÇÃO</span><h2 id="nfc-experience-title">Veja como <em>funciona.</em></h2><p className="nfc-muted">Role a página para explorar cada detalhe.</p></div>
    <div ref={track} className="nfc-track nfc-container" data-stage={stage}>
      <div ref={scene} className="nfc-scene" aria-hidden="true">
        <div className="nfc-scene-label"><span>REISDEVX / NFC</span><span>0{stage+1} — 04</span></div>
        <div className="nfc-scene-product"><Plaque dark={stage===3}/></div>
        <div className="nfc-signal"><i/><i/><i/></div>
        <div className="nfc-demo-phone"><div className="nfc-notch"/><div className="nfc-phone-camera"><QrCode size={35}/></div><div className="nfc-phone-info"><GoogleMark/><strong>Avalie sua experiência</strong><span>★★★★★</span><small>Link de avaliação • Demo</small></div></div>
        <div className="nfc-scene-bottom"><span>10 × 15 cm · modelo ilustrativo</span><div className="nfc-progress"><i/></div></div>
      </div>
      <ol className="nfc-chapters">{chapters.map((c,i)=><li key={c.label} aria-current={stage===i?"step":undefined}><span className="nfc-kicker">{c.label}</span><h3>{c.title}</h3><p>{c.text}</p></li>)}</ol>
    </div>
  </section>;
}

function Plaquinhas() {
  return <Shell><div className="nfc-page">
    <ScrollReveal className="nfc-reveal-shell">    <section className="nfc-hero"><div className="nfc-container nfc-hero-grid">
      <div className="nfc-hero-copy"><span className="nfc-kicker">REISDEVX / PRODUTOS DIGITAIS</span><h1>Conecte clientes.<br/><em>Em um toque.</em></h1><p>Plaquinhas de acrílico de balcão com NFC e QR Code para facilitar avaliações no Google. Modelos claro e escuro, referência de 10 × 15 cm e link personalizado.</p><div className="nfc-actions"><a className="nfc-btn" href={whatsapp()} target="_blank" rel="noopener noreferrer">Comprar agora <ArrowRight size={17}/></a><a className="nfc-btn nfc-secondary" href="#modelos">Conhecer modelos <ArrowDown size={16}/></a></div><div className="nfc-hero-details"><span><Check size={15}/> NFC + QR Code</span><span><Check size={15}/> Link personalizado</span></div></div>
      <div className="nfc-hero-art" role="img" aria-label="Representações ilustrativas de duas plaquinhas de acrílico para avaliações Google, nas cores clara e escura"><div className="nfc-hero-back"><Plaque dark/></div><div className="nfc-hero-front"><Plaque/></div><span className="nfc-art-caption">MODELOS ILUSTRATIVOS · QR CODE DEMONSTRATIVO</span></div>
    </div></section></ScrollReveal>
    <ScrollReveal className="nfc-reveal-shell">    <section className="nfc-strip"><div className="nfc-container">{[{icon:Nfc,t:"Acesso por aproximação"},{icon:QrCode,t:"Leitura pela câmera"},{icon:Palette,t:"Personalização"},{icon:Store,t:"Ideal para balcões"}].map(x=><div key={x.t}><x.icon size={25} strokeWidth={1.5}/><span>{x.t}</span></div>)}</div></section></ScrollReveal>
    <ScrollProduct/>
    <ScrollReveal className="nfc-reveal-shell">    <section id="modelos" className="nfc-models nfc-section"><div className="nfc-container"><span className="nfc-kicker">COLEÇÃO</span><h2>Dois estilos.<br/><em>A mesma tecnologia.</em></h2><div className="nfc-model-grid">{[{dark:false,name:"Modelo Claro",desc:"Fundo off-white e azul vibrante. Um visual leve para ambientes contemporâneos."},{dark:true,name:"Modelo Escuro",desc:"Preto e azul-marinho. Uma apresentação discreta e sofisticada."}].map(m=><article key={m.name} className="nfc-model"><div className="nfc-model-art"><Plaque dark={m.dark}/></div><div className="nfc-model-copy"><h3>{m.name}</h3><p>{m.desc}</p><a href={whatsapp(m.name)} target="_blank" rel="noopener noreferrer" className="nfc-btn nfc-buy">Comprar agora <ArrowRight size={16}/></a></div></article>)}</div><p className="nfc-note">Representações ilustrativas. Os QR Codes exibidos são fictícios; a unidade comercializada recebe o link escolhido pelo cliente. Modelo de referência: 10 × 15 cm.</p></div></section></ScrollReveal>
    <ScrollReveal className="nfc-reveal-shell">    <section className="nfc-section nfc-use"><div className="nfc-container"><span className="nfc-kicker">MAIS POSSIBILIDADES</span><h2>Um acesso direto<br/><em>ao seu negócio.</em></h2><div className="nfc-use-grid">{[{icon:Star,t:"Avaliações no Google",d:"Facilite o acesso ao perfil da empresa e incentive avaliações autênticas."},{icon:Globe2,t:"Sites e catálogos",d:"Leve o cliente ao seu site, cardápio digital ou catálogo de serviços."},{icon:MessageCircle,t:"Contato direto",d:"Direcione a um canal de atendimento ou página de contato."}].map(x=><article key={x.t}><x.icon size={28} strokeWidth={1.5}/><h3>{x.t}</h3><p>{x.d}</p></article>)}</div></div></section></ScrollReveal>
    <ScrollReveal className="nfc-reveal-shell">    <section className="nfc-section"><div className="nfc-container nfc-faq"><div><span className="nfc-kicker">DÚVIDAS FREQUENTES</span><h2>Informações <em>úteis.</em></h2></div><div>{questions.map(([q,a])=><details key={q}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div></div></section></ScrollReveal>
    <ScrollReveal className="nfc-reveal-shell">    <section className="nfc-final"><div className="nfc-container"><span className="nfc-kicker">VAMOS CONECTAR?</span><h2>Uma pequena placa.<br/><em>Novas possibilidades.</em></h2><p>Fale com a ReisDevX e solicite a sua plaquinha personalizada.</p><div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm"><Link to="/blog/$slug" params={{slug:"plaquinha-nfc-para-avaliacoes-google"}} className="underline underline-offset-4">Como funciona uma plaquinha NFC</Link><Link to="/blog/$slug" params={{slug:"como-conseguir-avaliacoes-google"}} className="underline underline-offset-4">Guia de avaliações no Google</Link></div><a className="nfc-btn" href={whatsapp()} target="_blank" rel="noopener noreferrer">Comprar agora <ArrowRight size={17}/></a></div></section></ScrollReveal>
  </div></Shell>;
}
