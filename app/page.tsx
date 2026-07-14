"use client";

import { useMemo, useState } from "react";

type Order = {
  id: string; client: string; value: string; status: "Aprobado" | "En revisión" | "Recibido";
  received: string; source: string; items: string; alert?: string;
};

const orders: Order[] = [
  { id: "PED-2026-00148", client: "Distribuciones Ebro", value: "58.760,00 €", status: "Aprobado", received: "13/07/2026 09:21", source: "Portal", items: "Papel MG Kraft 70 g — 24 t" },
  { id: "PED-2026-00147", client: "Comercial Rivera", value: "12.450,00 €", status: "En revisión", received: "13/07/2026 09:10", source: "PDF", items: "Papel MG Kraft 50 g — 6 t", alert: "El precio indicado no coincide con la tarifa vigente." },
  { id: "PED-2026-00146", client: "Embalajes Horizonte", value: "23.980,00 €", status: "Recibido", received: "13/07/2026 08:56", source: "Excel", items: "Papel alimentario 40 g — 12 t" },
  { id: "PED-2026-00145", client: "Soluciones Verdes SL", value: "98.500,00 €", status: "Aprobado", received: "13/07/2026 08:32", source: "E-mail", items: "Papel MG Kraft 90 g — 40 t" },
  { id: "PED-2026-00144", client: "Mercados del Norte", value: "7.320,00 €", status: "En revisión", received: "13/07/2026 08:15", source: "Word", items: "Papel alimentario 35 g — 3 t", alert: "Falta la fecha solicitada de entrega." },
];

const labels = {
  es: { overview: "Visión general", orders: "Pedidos", clients: "Clientes", integrations: "Integraciones", portal: "Portal del cliente", title: "Pedidos bajo control, desde la recepción hasta la aprobación", newOrder: "Nuevo pedido", today: "Pedidos hoy", review: "Pendientes de revisión", processed: "Procesados por SCI", recent: "Pedidos recientes", client: "Cliente", order: "Pedido", value: "Importe", status: "Estado", received: "Recibido", source: "Origen", intelligence: "Inteligencia SCI activa", processing: "Analizando documentos y validando la información comercial.", all: "Ver todos los pedidos", presentation: "Modo demostración", language: "Idioma" },
  pt: { overview: "Visão geral", orders: "Pedidos", clients: "Clientes", integrations: "Integrações", portal: "Portal do cliente", title: "Pedidos sob controle, do recebimento à aprovação", newOrder: "Novo pedido", today: "Pedidos hoje", review: "Aguardando revisão", processed: "Processados pela SCI", recent: "Pedidos recentes", client: "Cliente", order: "Pedido", value: "Valor", status: "Status", received: "Recebido", source: "Origem", intelligence: "Inteligência SCI ativa", processing: "Analisando documentos e validando as informações comerciais.", all: "Ver todos os pedidos", presentation: "Modo demonstração", language: "Idioma" },
  en: { overview: "Overview", orders: "Orders", clients: "Customers", integrations: "Integrations", portal: "Customer portal", title: "Orders under control, from intake to approval", newOrder: "New order", today: "Orders today", review: "Awaiting review", processed: "Processed by SCI", recent: "Recent orders", client: "Customer", order: "Order", value: "Amount", status: "Status", received: "Received", source: "Source", intelligence: "SCI intelligence active", processing: "Analyzing documents and validating commercial information.", all: "View all orders", presentation: "Demo mode", language: "Language" },
};

export default function Home() {
  const [lang, setLang] = useState<keyof typeof labels>("es");
  const [section, setSection] = useState("overview");
  const [selected, setSelected] = useState<Order | null>(null);
  const [showNew, setShowNew] = useState(false);
  const t = labels[lang];
  const nav = useMemo(() => [
    ["overview", "▦", t.overview], ["orders", "▤", t.orders], ["clients", "♙", t.clients],
    ["integrations", "⌁", t.integrations], ["portal", "↗", t.portal]
  ], [t]);

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brandmark">S</div><div><b>SCI</b><span>Secretaría Comercial<br/>Inteligente</span></div></div>
        <nav>{nav.map(([key, icon, name]) => <button key={key} className={section === key ? "active" : ""} onClick={() => setSection(key)}><i>{icon}</i>{name}</button>)}</nav>
        <div className="sidebarFoot"><span className="pulse"/> SCI conectada<small>Entorno seguro</small></div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div><span className="eyebrow">{t.presentation}</span><h1>{section === "overview" ? t.title : nav.find(n => n[0] === section)?.[2]}</h1></div>
          <div className="actions"><label>{t.language}<select value={lang} onChange={e => setLang(e.target.value as keyof typeof labels)}><option value="es">ES</option><option value="pt">PT</option><option value="en">EN</option></select></label><button className="primary" onClick={() => setShowNew(true)}>＋ {t.newOrder}</button></div>
        </header>

        {section === "overview" ? <Dashboard t={t} onSelect={setSelected}/> :
         section === "portal" ? <CustomerPortal lang={lang}/> :
         <Placeholder title={nav.find(n => n[0] === section)?.[2] || ""} section={section}/>} 
      </section>

      {selected && <OrderPanel order={selected} onClose={() => setSelected(null)}/>} 
      {showNew && <NewOrder lang={lang} onClose={() => setShowNew(false)}/>} 
    </main>
  );
}

function Dashboard({t, onSelect}: {t: typeof labels.es; onSelect:(o:Order)=>void}) {
  return <>
    <div className="metrics">
      <Metric icon="⌑" label={t.today} value="48" tone="cyan" detail="+12% vs. ayer"/>
      <Metric icon="◷" label={t.review} value="7" tone="violet" detail="3 con alertas"/>
      <Metric icon="◇" label={t.processed} value="41" tone="cyan" detail="85,4% automatizado"/>
      <article className="chart card"><div className="cardTitle">Pedidos por día <span>últimos 7 días</span></div><svg viewBox="0 0 420 125" role="img" aria-label="Evolución de pedidos"><defs><linearGradient id="line" x1="0" x2="1"><stop stopColor="#25d9f8"/><stop offset="1" stopColor="#8b5cf6"/></linearGradient></defs><path className="gridline" d="M20 25H405M20 65H405M20 105H405"/><path className="area" d="M20 103L75 72 130 55 185 67 240 24 295 43 350 62 405 48V110H20Z"/><path className="line" d="M20 103L75 72 130 55 185 67 240 24 295 43 350 62 405 48"/></svg><div className="chartDays"><span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span></div></article>
    </div>
    <div className="contentGrid">
      <article className="orders card"><div className="cardTitle">{t.recent}<button>{t.all} →</button></div><div className="table"><div className="tr th"><span>{t.client}</span><span>{t.order}</span><span>{t.value}</span><span>{t.status}</span><span>{t.source}</span></div>{orders.map(o => <button className="tr" key={o.id} onClick={() => onSelect(o)}><span><b>{o.client}</b><small>{o.received}</small></span><span>{o.id}</span><span>{o.value}</span><span><em className={`status ${o.status.replace(" ", "-").toLowerCase()}`}>{o.status}</em></span><span>{o.source}</span></button>)}</div></article>
      <aside className="ai card"><div className="aiTitle"><span className="pulse"/>{t.intelligence}</div><div className="orb"><span>SCI</span></div><p>{t.processing}</p><b>98% completado</b><div className="progress"><i/></div><hr/><h3>Actividad reciente</h3><ul><li><i>✓</i><span>Pedido PED-2026-00148 aprobado<small>09:21</small></span></li><li><i>!</i><span>Precio divergente detectado<small>09:10</small></span></li><li><i>↗</i><span>Nuevo pedido recibido por portal<small>08:56</small></span></li></ul></aside>
    </div>
  </>;
}

function Metric({icon,label,value,tone,detail}:{icon:string;label:string;value:string;tone:string;detail:string}) { return <article className="metric card"><div className={`metricIcon ${tone}`}>{icon}</div><div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div></article> }

function CustomerPortal({lang}:{lang:string}) { return <div className="portalWrap"><section className="portalIntro"><span className="eyebrow">SCI Portal</span><h2>{lang === "es" ? "Realice su pedido en pocos minutos" : lang === "pt" ? "Faça seu pedido em poucos minutos" : "Place your order in minutes"}</h2><p>{lang === "es" ? "Información completa desde el inicio, menos correcciones y seguimiento transparente." : "Informações completas desde o início, menos correções e acompanhamento transparente."}</p></section><form className="portalForm card"><div className="steps"><b>1</b><i/><b>2</b><i/><b>3</b></div><h3>Datos del pedido</h3><div className="fields"><label>Empresa<input defaultValue="Distribuciones Ebro"/></label><label>Referencia interna<input placeholder="Ej.: OC-45892"/></label><label className="wide">Producto<select><option>Papel MG Kraft 70 g</option><option>Papel alimentario 40 g</option></select></label><label>Cantidad<input defaultValue="24"/></label><label>Unidad<select><option>Toneladas</option><option>Bobinas</option></select></label><label>Fecha de entrega<input type="date" defaultValue="2026-08-10"/></label><label>Moneda<select><option>EUR — Euro</option><option>USD — Dólar</option></select></label></div><button type="button" className="primary">Continuar →</button></form></div> }

function Placeholder({title,section}:{title:string;section:string}) { return <div className="placeholder card"><div className="placeholderIcon">{section === "integrations" ? "⌁" : section === "clients" ? "♙" : "▤"}</div><h2>{title}</h2><p>Módulo preparado para la demostración. Los datos reales se conectarán durante el proyecto piloto.</p><button className="secondary">Explorar módulo</button></div> }

function OrderPanel({order,onClose}:{order:Order;onClose:()=>void}) { return <div className="overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}><section className="drawer"><button className="close" onClick={onClose}>×</button><span className="eyebrow">Análisis SCI</span><h2>{order.id}</h2><em className={`status ${order.status.replace(" ", "-").toLowerCase()}`}>{order.status}</em><dl><div><dt>Cliente</dt><dd>{order.client}</dd></div><div><dt>Artículos extraídos</dt><dd>{order.items}</dd></div><div><dt>Importe</dt><dd>{order.value}</dd></div><div><dt>Origen</dt><dd>{order.source}</dd></div></dl>{order.alert ? <div className="alert"><b>⚠ Revisión necesaria</b><p>{order.alert}</p></div> : <div className="success"><b>✓ Validación completada</b><p>Los datos coinciden con las reglas comerciales configuradas.</p></div>}<div className="confidence"><span>Confianza de extracción</span><b>98%</b><i><em/></i></div><button className="primary full">Aprobar y enviar al ERP</button><button className="secondary full" onClick={onClose}>Cerrar análisis</button></section></div> }

function NewOrder({lang,onClose}:{lang:string;onClose:()=>void}) { return <div className="overlay"><section className="modal"><button className="close" onClick={onClose}>×</button><span className="eyebrow">SCI Intake</span><h2>{lang === "es" ? "Procesar un nuevo pedido" : "Processar novo pedido"}</h2><p>Arrastre un archivo o seleccione el origen. SCI admite PDF, Excel, Word, CSV, TXT e imágenes.</p><div className="dropzone"><b>⇧</b><strong>Soltar documento aquí</strong><span>o haga clic para seleccionar</span><input type="file" aria-label="Seleccionar documento"/></div><div className="sourceBtns"><button>✉ E-mail</button><button>▦ Excel</button><button>▤ PDF / Word</button><button>↗ Portal</button></div><button className="primary full" onClick={onClose}>Iniciar análisis de demostración</button></section></div> }
