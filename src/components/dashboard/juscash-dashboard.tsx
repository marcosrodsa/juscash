"use client";

import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import Script from "next/script";
import type { User } from "@supabase/supabase-js";
import {
  FUNIL_AGG, ORIGENS_AGG, CAMPANHAS, CAMP_BY_MES, TOP_KW, TOP_KW_BY_MES, TOP_GRUPOS, TOP_GRUPOS_BY_MES,
  MESES, ORIGENS_LIST, STAGE_COLORS, CANAIS_CRM,
  n, brl, pct, pctN, getFunil, getOrigens, getFunilByOrigem,
  type Funil, type Origem, type Campanha, type CanalCRM,
} from "@/lib/dashboard-data";

declare const Chart: any;

interface Props { user: User | null; onSignOut: () => void; }

const TEAL = "#0F8B8D", NAVY = "#002355", AMBER = "#f59e0b";

function rag(val: number, g: number, a: number) {
  return val >= g ? "#28A745" : val >= a ? "#FFC107" : "#DC3545";
}

function Dot({ color }: { color: string }) {
  return <span style={{ width:8,height:8,borderRadius:"50%",background:color,display:"inline-block",marginRight:5,flexShrink:0 }} />;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".6px",color:"#6b7280",margin:"24px 0 14px",display:"flex",alignItems:"center",gap:8 }}>
      {children}
      <span style={{ flex:1,height:1,background:"#e2e8f0" }} />
    </div>
  );
}

function KPICard({ icon, label, value, rate, topColor, dot, trend }: {
  icon: string; label: string; value: string; rate: string; topColor?: string; dot?: string;
  trend?: { d: string; up: boolean } | null;
}) {
  return (
    <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",padding:"18px 20px",borderTop:`3px solid ${topColor||TEAL}`,position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",right:14,top:14,fontSize:20,opacity:.12 }}>{icon}</div>
      <div style={{ fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:".5px",color:"#6b7280",marginBottom:6,display:"flex",alignItems:"center",gap:5 }}>
        {dot && <Dot color={dot} />}{label}
      </div>
      <div style={{ display:"flex",alignItems:"baseline",gap:8 }}>
        <div style={{ fontSize:26,fontWeight:800,color:"#1a202c",lineHeight:1 }}>{value}</div>
        {trend && (
          <span style={{ fontSize:11,fontWeight:700,color:trend.up?"#10b981":"#ef4444",whiteSpace:"nowrap" }}>
            {trend.up?"↑":"↓"} {trend.d}
          </span>
        )}
      </div>
      <div style={{ fontSize:11,color:topColor===NAVY?NAVY:TEAL,fontWeight:600,marginTop:5 }}>{rate}</div>
    </div>
  );
}

export function JusCashDashboard({ user, onSignOut }: Props) {
  const [mes, setMes] = useState("all");
  const [plat, setPlat] = useState("all");
  const [origem, setOrigem] = useState("all");
  const [activeTab, setActiveTab] = useState<"dashboard"|"analise">("dashboard");
  const [chartReady, setChartReady] = useState(false);
  const [escalaLog, setEscalaLog] = useState(false);
  const [campSort, setCampSort] = useState({ col:"pctMql", dir:"desc" });
  const chartsRef = useRef<Record<string,any>>({});

  const funil = useMemo(() => getFunilByOrigem(mes, plat, origem), [mes, plat, origem]);
  const origens = useMemo(() => getOrigens(mes, plat), [mes, plat]);

  const campFilt = useMemo(() =>
    CAMPANHAS.filter(c => (mes==="all"||c.mes===mes) && (plat==="all"||c.plataforma===plat)),
    [mes, plat]);

  const kwData = useMemo(() =>
    mes === "all" ? TOP_KW : (TOP_KW_BY_MES[mes] ?? []),
    [mes]);

  const gruposData = useMemo(() =>
    mes === "all" ? TOP_GRUPOS : (TOP_GRUPOS_BY_MES[mes] ?? []),
    [mes]);

  // Métricas financeiras/alcance via CAMP_BY_MES (totais reais, inclui campanhas menores)
  const { invest, cliques, paidLeads, paidMqls, impressoes } = useMemo(() => {
    const mesesKeys = mes === "all" ? Object.keys(CAMP_BY_MES) : [mes];
    let invest=0, cliques=0, paidLeads=0, paidMqls=0, impressoes=0;
    for (const m of mesesKeys) {
      const byMes = CAMP_BY_MES[m] || {};
      const plats = plat === "all" ? Object.values(byMes) : (byMes[plat] ? [byMes[plat]] : []);
      for (const p of plats) {
        invest     += p.custo;
        cliques    += p.cliques;
        paidLeads  += p.leads;
        paidMqls   += p.mqls;
        impressoes += p.impressoes;
      }
    }
    return { invest, cliques, paidLeads, paidMqls, impressoes };
  }, [mes, plat]);
  const cpc = cliques>0 ? invest/cliques : 0;
  const cpl = paidLeads>0 ? invest/paidLeads : 0;
  const cmql= paidMqls>0 ? invest/paidMqls : 0;
  const cac = funil.ganhos>0 ? invest/funil.ganhos : 0;
  const ctr = impressoes>0 ? (cliques/impressoes*100) : 0;

  // Trend vs mês anterior (só quando um mês específico está selecionado)
  const prevMes = mes==="Fev/26"?"Jan/26":mes==="Mar/26"?"Fev/26":mes==="Abr/26"?"Mar/26":null;
  const prevFunil = useMemo(() => prevMes ? getFunilByOrigem(prevMes,"all","all") : null, [prevMes]);
  const trend = useCallback((curr: number, prev: number|undefined) => {
    if (!prev || prev===0 || !prevMes) return null;
    const d = ((curr-prev)/prev*100);
    return { d: Math.abs(d).toFixed(0)+"%", up: d>=0 };
  }, [prevMes]);

  const campSorted = useMemo(() => {
    const sorted = [...campFilt].sort((a:any,b:any) => {
      const av=a[campSort.col], bv=b[campSort.col];
      return campSort.dir==="desc" ? (bv>av?1:-1) : (av>bv?1:-1);
    });
    return sorted;
  }, [campFilt, campSort]);

  const destroyChart = useCallback((key: string) => {
    if (chartsRef.current[key]) { chartsRef.current[key].destroy(); delete chartsRef.current[key]; }
  }, []);

  const initCharts = useCallback(() => {
    if (typeof Chart === "undefined") return;

    // ── Origem chart ──────────────────────────────────────────
    const origemData = getOrigens(mes, plat);
    const el = document.getElementById("c-origem") as HTMLCanvasElement|null;
    if (el && origemData.length) {
      destroyChart("origem");
      chartsRef.current.origem = new Chart(el.getContext("2d"), {
        type:"bar",
        data:{
          labels: origemData.map(o=>o.nome),
          datasets:[
            { label:"Leads",     data:origemData.map(o=>o.leads),     backgroundColor:STAGE_COLORS.leads+"CC",    borderRadius:3 },
            { label:"MQLs",      data:origemData.map(o=>o.mqls),      backgroundColor:STAGE_COLORS.mqls+"CC",     borderRadius:3 },
            { label:"Processos", data:origemData.map(o=>o.processos), backgroundColor:STAGE_COLORS.processos+"CC",borderRadius:3 },
            { label:"Propostas", data:origemData.map(o=>o.propostas), backgroundColor:STAGE_COLORS.propostas+"CC",borderRadius:3 },
            { label:"Ganhos",    data:origemData.map(o=>o.ganhos),    backgroundColor:STAGE_COLORS.ganhos+"CC",   borderRadius:3 },
          ],
        },
        options:{
          indexAxis:"y",responsive:true,maintainAspectRatio:false,
          plugins:{legend:{position:"top",labels:{usePointStyle:true,padding:10,font:{size:11}}}},
          scales:{
            x:{ type:escalaLog?"logarithmic":"linear",beginAtZero:true,grid:{color:"#f1f5f9"},ticks:{callback:(v:number)=>v>=1000?Math.round(v/1000)+"k":v} },
            y:{ grid:{display:false} },
          },
        },
      });
    }

    // ── Conv chart ─────────────────────────────────────────────
    const convEl = document.getElementById("c-conv") as HTMLCanvasElement|null;
    if (convEl && origemData.length) {
      destroyChart("conv");
      const sorted = [...origemData].filter(o=>o.leads>0).sort((a,b)=>pctN(b.ganhos,b.leads)-pctN(a.ganhos,a.leads));
      const convData = sorted.map(o=>pctN(o.ganhos,o.leads));
      const convColors = sorted.map(o=>{ const v=pctN(o.ganhos,o.leads); return v>=30?STAGE_COLORS.ganhos:v>=15?AMBER:STAGE_COLORS.mqls; });
      chartsRef.current.conv = new Chart(convEl.getContext("2d"),{
        type:"bar",
        data:{ labels:sorted.map(o=>o.nome), datasets:[{ label:"% Lead→Ganho",data:convData,backgroundColor:convColors,borderRadius:4 }] },
        options:{
          indexAxis:"y",responsive:true,maintainAspectRatio:false,
          plugins:{legend:{display:false},tooltip:{callbacks:{label:(c:any)=>`${c.parsed.x.toFixed(1)}% conversão (${sorted[c.dataIndex].ganhos} ganhos / ${sorted[c.dataIndex].leads} leads)`}}},
          scales:{ x:{beginAtZero:true,grid:{color:"#f1f5f9"},ticks:{callback:(v:number)=>v+"%"},max:(Math.max(...convData)*1.3)||10}, y:{grid:{display:false}} },
        },
      });
    }


    // ── Mês chart ──────────────────────────────────────────────
    const mesEl = document.getElementById("c-mes") as HTMLCanvasElement|null;
    if (mesEl) {
      destroyChart("mes");
      const labels = MESES.map(m=>m+(m==="Abr/26"?" *":""));
      const leadsD = MESES.map(m=>getFunilByOrigem(m,plat,origem).leads);
      const mqlsD  = MESES.map(m=>getFunilByOrigem(m,plat,origem).mqls);
      const ganhosD= MESES.map(m=>getFunilByOrigem(m,plat,origem).ganhos);
      const pctLine= MESES.map((_,i)=>leadsD[i]>0?+((ganhosD[i]/leadsD[i])*100).toFixed(1):0);
      chartsRef.current.mes = new Chart(mesEl.getContext("2d"),{
        type:"bar",
        data:{ labels, datasets:[
          { type:"bar",  label:"Leads", data:leadsD,backgroundColor:STAGE_COLORS.leads+"99",borderColor:STAGE_COLORS.leads,borderWidth:1,borderRadius:4,yAxisID:"y" },
          { type:"bar",  label:"MQLs",  data:mqlsD, backgroundColor:STAGE_COLORS.mqls+"99", borderColor:STAGE_COLORS.mqls, borderWidth:1,borderRadius:4,yAxisID:"y" },
          { type:"line", label:"% Leads→Ganho",data:pctLine,borderColor:STAGE_COLORS.ganhos,backgroundColor:"transparent",borderWidth:2.5,pointRadius:5,tension:.4,yAxisID:"y2" },
        ]},
        options:{
          responsive:true,maintainAspectRatio:false,
          plugins:{legend:{position:"top",labels:{usePointStyle:true,padding:10,font:{size:11}}},tooltip:{mode:"index",intersect:false}},
          scales:{
            x:{grid:{display:false}},
            y:{beginAtZero:true,grid:{color:"#f1f5f9"},ticks:{maxTicksLimit:6}},
            y2:{beginAtZero:true,position:"right",grid:{display:false},ticks:{callback:(v:number)=>v+"%",maxTicksLimit:5}},
          },
        },
      });
    }

    // ── Taxa chart ─────────────────────────────────────────────
    const taxaEl = document.getElementById("c-taxa") as HTMLCanvasElement|null;
    if (taxaEl) {
      destroyChart("taxa");
      const calc=(m:string,a:keyof Funil,b:keyof Funil)=>{ const f=getFunilByOrigem(m,plat,origem); return f[b]>0?+((f[a]/f[b])*100).toFixed(1):0; };
      chartsRef.current.taxa = new Chart(taxaEl.getContext("2d"),{
        type:"line",
        data:{ labels:MESES, datasets:[
          { label:"Lead→MQL %",      data:MESES.map(m=>calc(m,"mqls","leads")),      borderColor:STAGE_COLORS.mqls,     backgroundColor:STAGE_COLORS.mqls+"18",fill:true, tension:.4,borderWidth:2,pointRadius:4 },
          { label:"MQL→Processo %",  data:MESES.map(m=>calc(m,"processos","mqls")),  borderColor:STAGE_COLORS.processos,fill:false,tension:.4,borderWidth:2,pointRadius:4 },
          { label:"Proposta→Ganho %",data:MESES.map(m=>calc(m,"ganhos","propostas")),borderColor:STAGE_COLORS.ganhos,   fill:false,tension:.4,borderWidth:2,pointRadius:4,borderDash:[5,3] },
        ]},
        options:{
          responsive:true,maintainAspectRatio:false,
          plugins:{legend:{position:"top",labels:{usePointStyle:true,padding:10,font:{size:11}}}},
          scales:{ x:{grid:{display:false}}, y:{beginAtZero:true,max:120,grid:{color:"#f1f5f9"},ticks:{callback:(v:number)=>v+"%"}} },
        },
      });
    }

    // ── Invest chart ───────────────────────────────────────────
    const investEl = document.getElementById("c-invest") as HTMLCanvasElement|null;
    if (investEl) {
      destroyChart("invest");
      const platsArr = plat==="all" ? ["Meta Ads","Google Ads"] : [plat];
      const mC = MESES.map(m=>plat==="Google Ads"?0:(CAMP_BY_MES[m]?.["Meta Ads"]?.custo||0));
      const gC = MESES.map(m=>plat==="Meta Ads"  ?0:(CAMP_BY_MES[m]?.["Google Ads"]?.custo||0));
      const leadsLine = MESES.map(m=>getFunil(m,plat).leads);
      const cplLine   = MESES.map(m=>{ const sp=platsArr.reduce((s,p)=>s+(CAMP_BY_MES[m]?.[p]?.custo||0),0); const l=platsArr.reduce((s,p)=>s+(CAMP_BY_MES[m]?.[p]?.leads||0),0); return l>0?+(sp/l).toFixed(2):0; });
      const cpMqlLine = MESES.map(m=>{ const sp=platsArr.reduce((s,p)=>s+(CAMP_BY_MES[m]?.[p]?.custo||0),0); const q=platsArr.reduce((s,p)=>s+(CAMP_BY_MES[m]?.[p]?.mqls||0),0); return q>0?+(sp/q).toFixed(2):0; });
      const alphaBar  = (m:string)=>mes==="all"||m===mes?"EE":"44";
      chartsRef.current.invest = new Chart(investEl.getContext("2d"),{
        type:"bar",
        data:{ labels:MESES.map(m=>m+(m==="Abr/26"?" *":"")), datasets:[
          { type:"bar",  label:"Meta Ads (R$)",    data:mC,       backgroundColor:MESES.map(m=>NAVY+alphaBar(m)),borderRadius:4,yAxisID:"y", stack:"inv",order:3 },
          { type:"bar",  label:"Google Ads (R$)",  data:gC,       backgroundColor:MESES.map(m=>TEAL+alphaBar(m)),borderRadius:4,yAxisID:"y", stack:"inv",order:2 },
          { type:"line", label:"Leads totais",     data:leadsLine,borderColor:AMBER,backgroundColor:AMBER+"18",fill:true,tension:.4,borderWidth:2,pointRadius:5,yAxisID:"y",borderDash:[4,2],order:1 },
          { type:"line", label:"CPL médio (R$)",   data:cplLine,  borderColor:"#10b981",fill:false,tension:.4,borderWidth:2.5,pointRadius:5,yAxisID:"y2",order:0 },
          { type:"line", label:"CPMql médio (R$)", data:cpMqlLine,borderColor:"#8b5cf6",fill:false,tension:.4,borderWidth:2.5,pointRadius:5,yAxisID:"y2",borderDash:[5,3],order:0 },
        ]},
        options:{
          responsive:true,maintainAspectRatio:false,
          plugins:{legend:{position:"top",labels:{usePointStyle:true,padding:10,font:{size:11}}},tooltip:{mode:"index",intersect:false}},
          scales:{
            x:{grid:{display:false}},
            y:{beginAtZero:true,grid:{color:"#f1f5f9"},ticks:{callback:(v:number)=>v>=1000?"R$"+Math.round(v/1000)+"k":v,maxTicksLimit:6}},
            y2:{position:"right",beginAtZero:true,grid:{display:false},ticks:{callback:(v:number)=>"R$"+v,maxTicksLimit:6}},
          },
        },
      });
    }

    // ── CPL chart ──────────────────────────────────────────────
    const cplEl = document.getElementById("c-cpl") as HTMLCanvasElement|null;
    if (cplEl) {
      destroyChart("cpl");
      const metaC = MESES.map(m=>CAMP_BY_MES[m]?.["Meta Ads"]?.custo||0);
      const googC = MESES.map(m=>CAMP_BY_MES[m]?.["Google Ads"]?.custo||0);
      const metaL = MESES.map(m=>CAMP_BY_MES[m]?.["Meta Ads"]?.leads||0);
      const googL = MESES.map(m=>CAMP_BY_MES[m]?.["Google Ads"]?.leads||0);
      const mCPL    = MESES.map((m,i)=>metaL[i]>0?+(metaC[i]/metaL[i]).toFixed(2):0);
      const gCPL    = MESES.map((m,i)=>googL[i]>0?+(googC[i]/googL[i]).toFixed(2):0);
      const mCPMql  = MESES.map(m=>{ const d=CAMP_BY_MES[m]?.["Meta Ads"]; return d&&d.mqls>0?+(d.custo/d.mqls).toFixed(2):0; });
      const gCPMql  = MESES.map(m=>{ const d=CAMP_BY_MES[m]?.["Google Ads"]; return d&&d.mqls>0?+(d.custo/d.mqls).toFixed(2):0; });
      chartsRef.current.cpl = new Chart(cplEl.getContext("2d"),{
        type:"line",
        data:{ labels:MESES, datasets:[
          { label:"Meta CPL",    data:plat==="Google Ads"?[]:mCPL,  borderColor:STAGE_COLORS.leads,    backgroundColor:STAGE_COLORS.leads+"18",fill:true, tension:.4,borderWidth:2,pointRadius:4 },
          { label:"Meta CPMql",  data:plat==="Google Ads"?[]:mCPMql,borderColor:STAGE_COLORS.leads,    fill:false,tension:.4,borderWidth:2,pointRadius:4,borderDash:[5,3] },
          { label:"Google CPL",  data:plat==="Meta Ads"  ?[]:gCPL,  borderColor:STAGE_COLORS.processos,backgroundColor:STAGE_COLORS.processos+"18",fill:true,tension:.4,borderWidth:2,pointRadius:4 },
          { label:"Google CPMql",data:plat==="Meta Ads"  ?[]:gCPMql,borderColor:STAGE_COLORS.processos,fill:false,tension:.4,borderWidth:2,pointRadius:4,borderDash:[5,3] },
        ]},
        options:{
          responsive:true,maintainAspectRatio:false,
          plugins:{legend:{position:"top",labels:{usePointStyle:true,padding:8,font:{size:10}}},tooltip:{mode:"index",intersect:false}},
          scales:{ x:{grid:{display:false}}, y:{beginAtZero:true,grid:{color:"#f1f5f9"},ticks:{callback:(v:number)=>"R$"+v}} },
        },
      });
    }
  }, [mes, plat, origem, escalaLog, destroyChart]);

  useEffect(() => {
    if (!chartReady || activeTab !== "dashboard") return;
    const timer = setTimeout(initCharts, 50);
    return () => clearTimeout(timer);
  }, [chartReady, initCharts, activeTab]);

  const sortCamp = (col: string) =>
    setCampSort(s => ({ col, dir: s.col===col && s.dir==="desc" ? "asc" : "desc" }));

  const campTot = useMemo(() => campSorted.reduce((s,c)=>({
    impressoes:s.impressoes+c.impressoes, cliques:s.cliques+c.cliques,
    custo:s.custo+c.custo, leads:s.leads+c.leads, mqls:s.mqls+c.mqls,
  }),{ impressoes:0,cliques:0,custo:0,leads:0,mqls:0 }), [campSorted]);

  const creativoAgg = useMemo(() => {
    const tipos = [
      { key:"LeadAd Meta",    match:(n:string)=>n.includes("LeadAd") },
      { key:"Conversion – Remarketing", match:(n:string)=>n.includes("Remarketing") },
      { key:"Conversion – Honorários",  match:(n:string)=>n.includes("Conversion")&&n.toLowerCase().includes("honorario") },
      { key:"Conversion – RPV",         match:(n:string)=>n.includes("Conversion")&&n.toLowerCase().includes("rpv") },
      { key:"Search – Honorários",      match:(n:string)=>n.includes("Search")&&n.toLowerCase().includes("honorario") },
      { key:"Search – Institucional",   match:(n:string)=>n.includes("Search")&&n.toLowerCase().includes("institucional") },
      { key:"Search – RPV",             match:(n:string)=>n.includes("Search")&&n.toLowerCase().includes("rpv") },
      { key:"Performance Max",          match:(n:string)=>n.includes("Pmax") },
      { key:"Lead WhatsApp",            match:(n:string)=>n.includes("Lead WhatsApp") },
      { key:"Engajamento",              match:(n:string)=>n.toLowerCase().includes("engajamento") },
      { key:"Orgânico/WhatsApp",        match:(n:string)=>n.includes("Orgânico") },
    ];
    return tipos.map(t=>{
      const rows = campFilt.filter(c=>t.match(c.campanha));
      const leads=rows.reduce((s,c)=>s+c.leads,0);
      const mqls=rows.reduce((s,c)=>s+c.mqls,0);
      const custo=rows.reduce((s,c)=>s+c.custo,0);
      const impressoes=rows.reduce((s,c)=>s+c.impressoes,0);
      const cliques=rows.reduce((s,c)=>s+c.cliques,0);
      return { tipo:t.key, leads, mqls, custo, impressoes, cliques,
        pctMql:leads>0?Math.round(mqls/leads*100):0,
        cpl:leads>0?custo/leads:0,
        cpMql:mqls>0?custo/mqls:0 };
    }).filter(r=>r.leads>0||r.custo>0);
  }, [campFilt]);

  const funilSteps = [
    { label:"Leads",    val:funil.leads,    color:STAGE_COLORS.leads },
    { label:"MQLs",     val:funil.mqls,     color:STAGE_COLORS.mqls },
    { label:"Processos",val:funil.processos,color:STAGE_COLORS.processos },
    { label:"Propostas",val:funil.propostas,color:STAGE_COLORS.propostas },
    { label:"Ganhos",   val:funil.ganhos,   color:STAGE_COLORS.ganhos },
  ];
  const insets = [0,6,12,18,24];

  const showInsight = origem==="Recompra" || mes==="all" || mes==="Mar/26";

  const fsel: React.CSSProperties = {
    background:"rgba(255,255,255,.1)",border:"1px solid rgba(255,255,255,.2)",color:"#fff",
    padding:"6px 10px",borderRadius:6,fontSize:12,cursor:"pointer",outline:"none",
  };
  const thStyle: React.CSSProperties = {
    padding:"9px 10px",textAlign:"right",fontSize:10,fontWeight:700,textTransform:"uppercase",
    letterSpacing:".4px",color:"#6b7280",background:"#f8fafc",borderBottom:"2px solid #e2e8f0",whiteSpace:"nowrap",cursor:"pointer",
  };
  const tdStyle: React.CSSProperties = { padding:"8px 10px",borderBottom:"1px solid #f0f4f8",textAlign:"right" };

  return (
    <>
      <Script
        src="https://cdn.jsdelivr.net/npm/chart.js@4.5.1"
        integrity="sha384-jb8JQMbMoBUzgWatfe6COACi2ljcDdZQ2OxczGA3bGNeWe+6DChMTBJemed7ZnvJ"
        crossOrigin="anonymous"
        onLoad={() => setChartReady(true)}
      />

      <style dangerouslySetInnerHTML={{ __html: `
        *{margin:0;padding:0;box-sizing:border-box}
        body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#eef2f7;color:#1a202c;font-size:14px}
        .camp-wrap{overflow-x:auto;overflow-y:auto;max-height:520px;scrollbar-width:thin;scrollbar-color:#0F8B8D #e2e8f0}
        .camp-wrap::-webkit-scrollbar{width:5px;height:5px}
        .camp-wrap::-webkit-scrollbar-thumb{background:#0F8B8D;border-radius:3px}
        .camp-table{width:max-content;min-width:100%;border-collapse:collapse;font-size:11.5px;font-variant-numeric:tabular-nums}
        .camp-table thead th{position:sticky;top:0;z-index:2;padding:9px 10px;background:#002355;color:rgba(255,255,255,.65);font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.55px;white-space:nowrap;cursor:pointer;text-align:right;border-bottom:2px solid rgba(255,255,255,.1)}
        .camp-table thead th:hover{color:#fff;background:#003070}
        .camp-table .sc0{position:sticky;left:0;z-index:1;min-width:54px;max-width:54px;font-size:11px;color:#374151}
        .camp-table .sc1{position:sticky;left:54px;z-index:1;min-width:72px;max-width:72px}
        .camp-table .sc2{position:sticky;left:126px;z-index:1;min-width:94px;max-width:94px}
        .camp-table .sc3{position:sticky;left:220px;z-index:1;min-width:210px;max-width:210px;box-shadow:3px 0 10px rgba(0,0,0,.1)}
        .camp-table thead .sc0,.camp-table thead .sc1,.camp-table thead .sc2,.camp-table thead .sc3{z-index:3}
        .camp-table tbody td{padding:6px 10px;border-bottom:1px solid #f0f4f8;background:#fff;white-space:nowrap;text-align:right;color:#374151}
        .camp-table tbody tr:nth-child(even) td{background:#fafbfd}
        .camp-table tbody tr:hover td{background:#eef4ff!important}
        .camp-table tfoot td{padding:8px 10px;background:#f0f4f8;font-weight:700;font-size:11px;color:#002355;border-top:2px solid #002355;text-align:right;position:sticky;bottom:0;z-index:2;white-space:nowrap}
        .pill{display:inline-block;padding:2px 7px;border-radius:4px;font-size:10px;font-weight:700}
        .pill-meta{background:#dbeafe;color:#1d4ed8}
        .pill-google{background:#dcfce7;color:#15803d}
        .pct-wrap{display:flex;align-items:center;justify-content:flex-end;gap:5px}
        .pct-bar{width:38px;height:3px;background:#e2e8f0;border-radius:2px;overflow:hidden;flex-shrink:0}
        .pct-fill{height:100%;border-radius:2px}
        .st{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:20px;font-size:9.5px;font-weight:800;letter-spacing:.3px}
        .st-g{background:#dcfce7;color:#15803d}
        .st-a{background:#fef3c7;color:#92400e}
        .st-n{background:#f1f5f9;color:#94a3b8}
        .st-mes{display:block;font-size:9px;color:#6b7280;font-weight:500;margin-top:2px}
        .funil-tbl{width:100%;border-collapse:collapse;font-size:12px}
        .funil-tbl th{padding:8px 10px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;color:#6b7280;background:#f8fafc;border-bottom:2px solid #e2e8f0}
        .funil-tbl th:first-child{text-align:left}
        .funil-tbl td{padding:8px 10px;border-bottom:1px solid #f0f4f8;text-align:right}
        .funil-tbl td:first-child{text-align:left;font-weight:600;color:#002355}
        .funil-tbl tr:hover td{background:#f8fafc}
        .funil-tbl tr.best td{background:#f0fdf4}
        .pct-chip{display:inline-block;padding:2px 7px;border-radius:12px;font-size:11px;font-weight:700}
        .pct-hi{background:#dcfce7;color:#15803d}
        .pct-lo{background:#fee2e2;color:#991b1b}
        .pct-md{background:#fef3c7;color:#92400e}
        .bar-cell{display:flex;align-items:center;gap:6px}
        .bar-bg{flex:1;height:4px;background:#e2e8f0;border-radius:2px;min-width:36px}
        .bar-fill{height:100%;border-radius:2px}
        .no-data{text-align:center;padding:24px;color:#6b7280;font-size:12px}
        .sort-asc::after{content:' ▲';color:#0F8B8D;font-size:9px}
        .sort-desc::after{content:' ▼';color:#0F8B8D;font-size:9px}
        select option{background:#002355}

        /* ── Responsive ── */
        .dash-header{display:flex;align-items:center;justify-content:space-between;height:58px;padding:0 28px;flex-wrap:nowrap;gap:8px}
        .dash-filters{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
        .dash-logo-block{display:flex;align-items:center;gap:14px;flex-shrink:0}
        .dash-logo-text{display:block}
        .grid-5{display:grid;grid-template-columns:repeat(5,1fr);gap:20px}
        .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
        .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:20px}
        .grid-2-1{display:grid;grid-template-columns:2fr 1fr;gap:20px}
        .dash-body{max-width:1300px;margin:0 auto;padding:22px}
        /* grid children never overflow their cell */
        .grid-2>*,.grid-2-1>*,.grid-3>*,.grid-5>*{min-width:0;overflow:hidden}

        @media(max-width:900px){
          .grid-5{grid-template-columns:repeat(3,1fr)}
          .grid-3{grid-template-columns:repeat(2,1fr)}
          .grid-2{grid-template-columns:1fr}
          .grid-2-1{grid-template-columns:1fr}
        }
        @media(max-width:600px){
          .dash-header{height:auto;padding:12px 14px;flex-direction:column;align-items:flex-start;gap:12px}
          .dash-filters{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:8px}
          .dash-filters select{width:100%;font-size:13px!important;padding:9px 10px!important;border-radius:8px!important;min-height:42px;-webkit-appearance:none}
          .dash-filters button{grid-column:1/-1;font-size:13px!important;padding:9px 12px!important;min-height:42px}
          .dash-logo-text{display:none}
          .grid-5{grid-template-columns:repeat(2,1fr);gap:12px}
          .grid-3{grid-template-columns:1fr}
          .grid-2{grid-template-columns:1fr}
          .grid-2-1{grid-template-columns:1fr}
          .dash-body{padding:12px}
          .camp-wrap{max-height:380px}
          /* Charts: prevent canvas overflow on mobile */
          canvas{max-width:100%!important;width:100%!important}
          /* Grid children: force containment */
          .grid-2>*,.grid-2-1>*,.grid-3>*,.grid-5>*{overflow:hidden}
          /* Disable sticky columns on mobile — let table scroll freely */
          .camp-table .sc0,.camp-table .sc1,.camp-table .sc2,.camp-table .sc3{position:relative!important;left:auto!important;box-shadow:none!important}
          .camp-table thead .sc0,.camp-table thead .sc1,.camp-table thead .sc2,.camp-table thead .sc3{position:sticky!important;top:0!important;left:auto!important;z-index:2!important}
          .camp-table .sc3{min-width:140px!important;max-width:140px!important}
        }
      `}} />

      {/* ── HEADER ── */}
      <div className="dash-header" style={{ background:NAVY,position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 8px rgba(0,0,0,.25)" }}>
        <div className="dash-logo-block">
          <img src="https://www.juscash.com.br/wp-content/themes/s3/assets/img/logo-white.svg" alt="JusCash" style={{ height:28 }} />
          <div className="dash-logo-text">
            <div style={{ color:"#fff",fontSize:15,fontWeight:700 }}>JusCash Dashboard</div>
            <div style={{ color:"rgba(255,255,255,.45)",fontSize:11 }}>Performance · Campanhas · Funil</div>
          </div>
        </div>
        <div className="dash-filters">
          <select style={fsel} value={mes} onChange={e=>{setMes(e.target.value);setChartReady(false);setTimeout(()=>setChartReady(true),50);}}>
            <option value="all">Todos os meses</option>
            {["Jan/26","Fev/26","Mar/26","Abr/26"].map(m=><option key={m} value={m}>{m.replace("Jan","Janeiro").replace("Fev","Fevereiro").replace("Mar","Março").replace("Abr","Abril").replace("/26"," 2026")}</option>)}
          </select>
          <select style={fsel} value={origem} onChange={e=>{setOrigem(e.target.value);setChartReady(false);setTimeout(()=>setChartReady(true),50);}}>
            <option value="all">Todas as origens</option>
            {ORIGENS_LIST.map(o=><option key={o} value={o}>{o}</option>)}
          </select>
          <select style={fsel} value={plat} onChange={e=>{setPlat(e.target.value);setChartReady(false);setTimeout(()=>setChartReady(true),50);}}>
            <option value="all">Todas as plataformas</option>
            <option value="Meta Ads">Meta Ads</option>
            <option value="Google Ads">Google Ads</option>
          </select>
          <div style={{ background:TEAL,color:"#fff",fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:20 }}>Jan–Abr 2026</div>
          <button onClick={onSignOut} style={{ background:"rgba(255,255,255,.1)",border:"1px solid rgba(255,255,255,.25)",color:"rgba(255,255,255,.8)",padding:"6px 14px",borderRadius:6,fontSize:12,cursor:"pointer",textDecoration:"none" }}
            onMouseEnter={e=>{(e.target as HTMLElement).style.background="rgba(220,38,38,.7)";}}
            onMouseLeave={e=>{(e.target as HTMLElement).style.background="rgba(255,255,255,.1)";}}>
            ⎋ Sair
          </button>
        </div>
      </div>

      {/* ── TABS ── */}
      <div style={{ background:NAVY,borderBottom:"2px solid rgba(255,255,255,.1)",display:"flex",padding:"0 28px",gap:4 }}>
        {(["dashboard","analise"] as const).map(tab=>(
          <button key={tab} onClick={()=>setActiveTab(tab)} style={{
            color: activeTab===tab ? "#fff" : "rgba(255,255,255,.5)",
            fontSize:12,fontWeight:600,padding:"10px 18px",cursor:"pointer",
            borderBottom: activeTab===tab ? `2px solid ${TEAL}` : "2px solid transparent",
            marginBottom:-2,transition:"color .15s,border-color .15s",
            background:"none",border:"none",borderBottomStyle:"solid",
          }}>
            {tab==="dashboard" ? "📊 Dashboard" : "🔬 Análise Estratégica"}
          </button>
        ))}
      </div>

      {/* ── TAB: DASHBOARD ── */}
      {activeTab==="dashboard" && (
        <div className="dash-body">

          {/* Banners */}
          {mes==="Abr/26" && (
            <div style={{ borderRadius:8,padding:"9px 14px",fontSize:12,lineHeight:1.5,marginBottom:20,background:"#fef3c7",border:"1px solid #fde68a" }}>
              ⚠️ <strong>Dados parciais:</strong> Abril/26 ainda em andamento — números incompletos. Compare com cautela.
            </div>
          )}
          {origem!=="all" && (
            <div style={{ borderRadius:8,padding:"9px 14px",fontSize:12,lineHeight:1.5,marginBottom:20,background:"#eff6ff",border:"1px solid #93c5fd",color:"#1e3a5f" }}>
              ℹ️ <strong>Atenção — fontes distintas:</strong> Funil filtrado por origem "<strong>{origem}</strong>" usa dados do CRM. Cards financeiros usam dados das plataformas sem filtro de origem.
            </div>
          )}

          {/* ── KPIs Funil ── */}
          <SectionTitle>Visão Geral · Funil{prevMes && <span style={{ fontSize:10,fontWeight:500,color:"#9ca3af",marginLeft:8,textTransform:"none",letterSpacing:0 }}>vs {prevMes}</span>}</SectionTitle>
          <div className="grid-5">
            <KPICard icon="👥" label="Leads"            value={n(funil.leads)}    rate="período selecionado"                    dot={rag(100,1,0)} trend={trend(funil.leads,prevFunil?.leads)} />
            <KPICard icon="⚖️" label="MQLs (Advogados)" value={n(funil.mqls)}     rate={pct(funil.mqls,funil.leads)+" dos leads"} dot={rag(pctN(funil.mqls,funil.leads),60,45)} trend={trend(funil.mqls,prevFunil?.mqls)} />
            <KPICard icon="📄" label="Processos Enviados"value={n(funil.processos)}rate={pct(funil.processos,funil.mqls)+" dos MQLs"} dot={rag(pctN(funil.processos,funil.mqls),78,60)} trend={trend(funil.processos,prevFunil?.processos)} />
            <KPICard icon="📋" label="Propostas"         value={n(funil.propostas)}rate={pct(funil.propostas,funil.processos)+" dos processos"} dot={rag(pctN(funil.propostas,funil.processos),25,15)} trend={trend(funil.propostas,prevFunil?.propostas)} />
            <KPICard icon="🏆" label="Ganhos"            value={n(funil.ganhos)}   rate={pct(funil.ganhos,funil.propostas)+" das propostas"} topColor={NAVY} dot={rag(pctN(funil.ganhos,funil.propostas),70,50)} trend={trend(funil.ganhos,prevFunil?.ganhos)} />
          </div>

          {/* ── KPIs Financeiro ── */}
          <SectionTitle>Visão Geral · Financeiro</SectionTitle>
          <div className="grid-5">
            <KPICard icon="💰" label="R$ Total Investido" value={invest>0?brl(invest):"—"}  rate={mes==="all"?"Jan–Mar 2026 · Meta + Google":"mês selecionado"} topColor={AMBER} />
            <KPICard icon="🖱️" label="R$ CPC · Custo por Clique" value={cpc>0?brl(cpc):"—"} rate={cliques>0?n(cliques)+" cliques":"—"} topColor={AMBER} />
            <KPICard icon="🔍" label="R$ CPL · Custo por Lead"   value={cpl>0?brl(cpl):"—"} rate={paidLeads>0?n(paidLeads)+" leads pagos":"—"} topColor={AMBER} />
            <KPICard icon="⚖️" label="R$ MQL · Custo por MQL"    value={cmql>0?brl(cmql):"—"} rate={paidMqls>0?n(paidMqls)+" MQLs":"—"} topColor={AMBER} />
            <KPICard icon="🎯" label="R$ CAC · Custo por Ganho"  value={cac>0?brl(cac):"—"}  rate={cac>0?n(funil.ganhos)+" ganhos":"sem ganhos"} topColor={NAVY} />
          </div>

          {/* ── KPIs Alcance ── */}
          <SectionTitle>Visão Geral · Alcance</SectionTitle>
          <div className="grid-3">
            <KPICard icon="👁️" label="Impressões" value={impressoes>0?n(impressoes):"—"} rate={impressoes>0?(impressoes/1000).toFixed(0)+"k impressões · mídia paga":"—"} />
            <KPICard icon="🖱️" label="Cliques"    value={cliques>0?n(cliques):"—"}        rate={cliques>0?"de "+n(impressoes)+" impressões":"—"} />
            <KPICard icon="📊" label="CTR · Taxa de Clique" value={ctr>0?ctr.toFixed(2)+"%":"—"}
              rate={ctr>0?(ctr>=2?"✅ Acima de 2% (bom)":ctr>=1?"⚠️ Entre 1–2% (ok)":"🔴 Abaixo de 1%"):"—"} topColor={NAVY} />
          </div>

          {/* ── Insight Recompra only ── */}
          {origem==="Recompra" && (
            <div style={{ background:"#fffbeb",border:"1px solid #fde68a",borderLeft:`4px solid ${AMBER}`,borderRadius:12,padding:"14px 18px",marginTop:20 }}>
              <div style={{ fontSize:13,fontWeight:700,color:"#92400e",marginBottom:5 }}>⭐ Canal: Recompra</div>
              <div style={{ fontSize:12,color:"#78350f",lineHeight:1.65 }}>
                Recompra é o canal de maior taxa de conversão (~48% lead→ganho) com custo zero de aquisição de mídia. Altamente sub-explorado vs Busca Paga.
              </div>
            </div>
          )}

          {/* ── Funil de Conversão ── */}
          <SectionTitle>Funil de Conversão</SectionTitle>
          <div className="grid-2-1">
            {/* Volume por Canal */}
            <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",padding:"20px 22px" }}>
              <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6 }}>
                <div>
                  <div style={{ fontSize:13,fontWeight:700,color:"#1a202c" }}>Volume por Canal de Origem</div>
                  <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:14 }}>Top canais — volume em cada etapa</div>
                </div>
                <button onClick={()=>setEscalaLog(v=>!v)} style={{ fontSize:11,background:"none",border:"1px solid #e2e8f0",borderRadius:5,padding:"3px 8px",cursor:"pointer",color:"#6b7280" }}>
                  {escalaLog?"escala linear":"escala log"}
                </button>
              </div>
              <div style={{ position:"relative",height:280,overflow:"hidden" }}><canvas id="c-origem" /></div>
            </div>

            {/* Funil Visual */}
            <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",padding:"20px 22px" }}>
              <div style={{ fontSize:13,fontWeight:700,color:"#1a202c" }}>Funil Total</div>
              <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:10 }}>Acumulado do período</div>
              <div style={{ display:"flex",alignItems:"stretch",gap:12 }}>
                <div style={{ flex:1 }}>
                  {funilSteps.map((s,i)=>{
                    const ti=insets[i], bi=insets[i+1]??ti+6;
                    const clip=`polygon(${ti}% 0%,${100-ti}% 0%,${100-bi}% 100%,${bi}% 100%)`;
                    const next=funilSteps[i+1];
                    return (
                      <div key={s.label} style={{ position:"relative",height:46,marginBottom:6,zIndex:funilSteps.length-i }}>
                        <div style={{ position:"absolute",inset:0,background:s.color,clipPath:clip }} />
                        <div style={{ position:"relative",zIndex:2,height:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",color:"#fff",paddingLeft:`calc(${ti+2}% + 12px)`,paddingRight:`calc(${ti+2}% + 12px)` }}>
                          <span style={{ fontSize:11,fontWeight:700,whiteSpace:"nowrap" }}>{s.label}</span>
                          <span style={{ fontSize:14,fontWeight:800,whiteSpace:"nowrap" }}>{n(s.val)}</span>
                        </div>
                        {next && (
                          <div style={{ position:"absolute",bottom:-12,left:"50%",transform:"translateX(-50%)",zIndex:10,whiteSpace:"nowrap",background:"#fff",color:NAVY,fontSize:11,fontWeight:800,padding:"3px 12px",borderRadius:20,border:`2px solid ${TEAL}`,boxShadow:"0 2px 6px rgba(0,0,0,.15)" }}>
                            {pct(next.val,s.val)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div style={{ display:"flex",flexDirection:"column",alignItems:"center",width:48 }}>
                  <div style={{ flex:1,width:2,background:`linear-gradient(to bottom,${NAVY},${TEAL})`,borderRadius:2 }} />
                  <div style={{ background:TEAL,color:"#fff",fontSize:13,fontWeight:900,padding:"6px 10px",borderRadius:8,textAlign:"center",lineHeight:1.3,whiteSpace:"nowrap",boxShadow:`0 2px 6px rgba(15,139,141,.35)` }}>
                    {pct(funil.ganhos,funil.leads)}<br/><span style={{ fontSize:9,opacity:.85 }}>ganhos</span>
                  </div>
                  <div style={{ flex:1,width:2,background:`linear-gradient(to bottom,${TEAL},${TEAL})`,borderRadius:2 }} />
                  <div style={{ width:0,height:0,borderLeft:"6px solid transparent",borderRight:"6px solid transparent",borderTop:`10px solid ${TEAL}`,marginTop:-1 }} />
                  <div style={{ fontSize:9,color:"#6b7280",textAlign:"center",marginTop:4,textTransform:"uppercase",letterSpacing:".4px" }}>leads →<br/>ganhos</div>
                </div>
              </div>
            </div>
          </div>

          {/* Callout gargalo funil */}
          {(() => {
            const dropPct = funil.mqls>0 ? pctN(funil.processos,funil.mqls) : 0;
            if (dropPct>0 && dropPct<35) return (
              <div style={{ marginTop:16,background:"#fef2f2",border:"1px solid #fecaca",borderLeft:"4px solid #ef4444",borderRadius:"0 8px 8px 0",padding:"10px 16px",display:"flex",alignItems:"center",gap:10 }}>
                <span style={{ fontSize:16 }}>⚠️</span>
                <div style={{ fontSize:12,color:"#7f1d1d" }}>
                  <strong>Gargalo crítico:</strong> MQL→Processo em <strong>{dropPct.toFixed(0)}%</strong> — apenas {n(funil.processos)} de {n(funil.mqls)} MQLs enviaram processo. Este é o maior ponto de perda no funil. Investigar: tempo de resposta do comercial e critério de qualificação.
                </div>
              </div>
            );
            return null;
          })()}

          {/* % Conversão + Mix de Canais */}
          <div className="grid-2" style={{ marginTop:20 }}>
            <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",padding:"20px 22px" }}>
              <div style={{ fontSize:13,fontWeight:700 }}>% Conversão (Ganho) por Canal</div>
              <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:14 }}>Taxa lead→ganho por origem — identifica canais de maior qualidade</div>
              <div style={{ position:"relative",height:250,overflow:"hidden" }}><canvas id="c-conv" /></div>
            </div>
            <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",padding:"20px 22px" }}>
              <div style={{ fontSize:13,fontWeight:700 }}>De onde vieram os leads?</div>
              <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:14 }}>Fatia % de cada canal no total mensal · célula mais escura = maior participação</div>
              {(() => {
                const mxMeses = ["Jan/26","Fev/26","Mar/26"] as const;
                const rows = (ORIGENS_AGG["Jan/26|all"]||[]).map(o=>o.nome);
                // taxas Lead→Ganho por canal (acumulado Jan-Abr, fonte ORIGENS_AGG all|all)
                const ganhoRate: Record<string,number> = {
                  "Busca Paga":2.10,"Contato Direto":28.57,"Recompra":48.43,
                  "Reanálise Proativa":6.63,"Contato reativo de lead":10.65,
                  "Contato ativo":11.02,"Busca Orgânica":8.67,
                };
                type MxRow = { nome:string; vals: number[]; leads: number[]; delta: number };
                const data: MxRow[] = rows.map(nome=>{
                  const leadsArr = mxMeses.map(m=>(ORIGENS_AGG[`${m}|all`]||[]).find((o:any)=>o.nome===nome)?.leads||0);
                  const totArr   = mxMeses.map(m=>(ORIGENS_AGG[`${m}|all`]||[]).reduce((s:number,o:any)=>s+o.leads,0));
                  const vals = leadsArr.map((l,i)=>totArr[i]>0?+((l/totArr[i])*100).toFixed(1):0);
                  return { nome, vals, leads:leadsArr, delta: vals[2]-vals[0] };
                });
                const totals = mxMeses.map(m=>(ORIGENS_AGG[`${m}|all`]||[]).reduce((s:number,o:any)=>s+o.leads,0));
                // efeito-mix: simular março com mix E taxa de ganho de fevereiro
                const marTotal = totals[2];
                const fevPct   = data.map(r=>r.vals[1]/100);
                const marPct   = data.map(r=>r.vals[2]/100);
                // taxas de ganho reais por mês (não acumuladas)
                const fevGR = data.map(r=>{
                  const e=(ORIGENS_AGG["Fev/26|all"]||[]).find((o:any)=>o.nome===r.nome);
                  return e&&e.leads>0?e.ganhos/e.leads:0;
                });
                const marGR = data.map(r=>{
                  const e=(ORIGENS_AGG["Mar/26|all"]||[]).find((o:any)=>o.nome===r.nome);
                  return e&&e.leads>0?e.ganhos/e.leads:0;
                });
                // cenário A: mix FEV + taxa FEV aplicados ao volume MAR
                const ganhosFevMix = data.reduce((s,_r,i)=>s+fevPct[i]*marTotal*fevGR[i],0);
                // cenário B: mix MAR + taxa MAR (realidade)
                const ganhosMarMix = data.reduce((s,_r,i)=>s+marPct[i]*marTotal*marGR[i],0);
                // decompor: mix vs qualidade
                const ganhosMixOnly = data.reduce((s,_r,i)=>s+fevPct[i]*marTotal*marGR[i],0); // mix FEV + taxa MAR
                const difTotal  = Math.round(ganhosFevMix-ganhosMarMix);
                const difMix    = Math.round(ganhosMixOnly-ganhosMarMix);
                const difQual   = Math.round(ganhosFevMix-ganhosMixOnly);
                return (
                  <div style={{ overflowX:"auto" }}>
                    <table style={{ width:"100%",borderCollapse:"collapse",fontSize:11 }}>
                      <thead>
                        <tr>
                          <th style={{ ...thStyle,textAlign:"left",color:"#374151",borderBottom:"none" }} rowSpan={2}>Canal</th>
                          {mxMeses.map(m=>(
                            <th key={m} colSpan={2} style={{ ...thStyle,color:"#374151",textAlign:"center",borderBottom:"1px solid rgba(255,255,255,.15)" }}>{m.replace("/26","")}</th>
                          ))}
                          <th style={{ ...thStyle,color:"#374151",borderBottom:"none" }} rowSpan={2}>Δ Mix</th>
                        </tr>
                        <tr>
                          {mxMeses.map(m=>[
                            <th key={m+"mix"} style={{ ...thStyle,fontSize:9,color:"rgba(255,255,255,.7)",fontWeight:500 }}>mix%</th>,
                            <th key={m+"g"} style={{ ...thStyle,fontSize:9,color:TEAL,fontWeight:600 }}>ganho%</th>,
                          ])}
                        </tr>
                        <tr>
                          <td style={{ ...tdStyle,fontSize:10,color:"#9ca3af",textAlign:"left",paddingBottom:6 }}>n= leads</td>
                          {mxMeses.map((m,i)=>[
                            <td key={m+"t"} style={{ ...tdStyle,fontSize:10,color:"#9ca3af",paddingBottom:6 }}>{n(totals[i])}</td>,
                            <td key={m+"tg"} style={{ ...tdStyle,fontSize:10,color:"#9ca3af",paddingBottom:6 }}>Lead→Ganho</td>,
                          ])}
                          <td />
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((row,ri)=>{
                          const maxVal = Math.max(...row.vals);
                          // ganho% por mês calculado do ORIGENS_AGG
                          const grByMes = mxMeses.map(m=>{
                            const list = ORIGENS_AGG[`${m}|all`]||[];
                            const entry = list.find((o:any)=>o.nome===row.nome);
                            return entry&&entry.leads>0?+((entry.ganhos/entry.leads)*100).toFixed(1):0;
                          });
                          return (
                            <tr key={ri} style={{ borderBottom:"1px solid #f1f5f9" }}>
                              <td style={{ ...tdStyle,textAlign:"left",fontWeight:600,color:NAVY,whiteSpace:"nowrap" }}>{row.nome}</td>
                              {row.vals.map((v,vi)=>{
                                const intensity = maxVal>0?v/maxVal:0;
                                const bg = `rgba(0,35,85,${(intensity*0.18).toFixed(2)})`;
                                const gr = grByMes[vi];
                                const grColor = gr>=20?"#10b981":gr>=5?"#f59e0b":"#ef4444";
                                return [
                                  <td key={vi+"m"} style={{ ...tdStyle,background:bg,fontWeight:v===maxVal?700:400,color:v===maxVal?NAVY:"#374151" }}>
                                    {v>0?v.toFixed(1)+"%":"—"}
                                  </td>,
                                  <td key={vi+"g"} style={{ ...tdStyle,fontWeight:700,color:grColor,fontSize:10 }}>
                                    {gr>0?gr.toFixed(1)+"%":"—"}
                                  </td>,
                                ];
                              })}
                              <td style={{ ...tdStyle,fontWeight:700,color:row.delta>1?"#ef4444":row.delta<-1?"#10b981":"#9ca3af",whiteSpace:"nowrap" }}>
                                {row.delta>0?"+":""}{row.delta.toFixed(1)}pp
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                    {/* callout matemático */}
                    <div style={{ marginTop:14,borderRadius:8,padding:"12px 14px",background:"#f0f9ff",border:"1px solid #bae6fd" }}>
                      <div style={{ fontSize:11,fontWeight:700,color:NAVY,marginBottom:8 }}>📐 Se março tivesse o mix e a qualidade de fevereiro — a conta:</div>
                      <div style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:10 }}>
                        {[
                          { label:"Cenário: mix + qualidade de Fev", val:Math.round(ganhosFevMix), color:TEAL },
                          { label:"Realidade de Março", val:Math.round(ganhosMarMix), color:"#ef4444" },
                        ].map((c,i)=>(
                          <div key={i} style={{ flex:"1 1 140px",background:"#fff",borderRadius:6,padding:"8px 12px",border:`2px solid ${c.color}` }}>
                            <div style={{ fontSize:9,textTransform:"uppercase",letterSpacing:".5px",color:"#6b7280",marginBottom:2 }}>{c.label}</div>
                            <div style={{ fontSize:20,fontWeight:800,color:c.color }}>~{n(c.val)}</div>
                            <div style={{ fontSize:9,color:"#9ca3af" }}>ganhos esperados</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ fontSize:11,color:"#374151",lineHeight:1.8,marginBottom:8 }}>
                        Dos <strong>~{difTotal} ganhos a menos</strong> em março vs cenário Fev:
                      </div>
                      <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
                        <div style={{ padding:"4px 10px",borderRadius:6,background:"#fef3c7",fontSize:11,fontWeight:700,color:"#92400e" }}>
                          📊 Efeito mix: ~{difMix} ganhos — Busca Paga cresceu de 65.7% → 71.4%
                        </div>
                        <div style={{ padding:"4px 10px",borderRadius:6,background:"#fef2f2",fontSize:11,fontWeight:700,color:"#991b1b" }}>
                          📉 Efeito qualidade: ~{difQual} ganhos — taxa de Busca Paga caiu de 2.6% → 1.2%
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* ── Evolução Mensal ── */}
          <SectionTitle>Evolução Mensal</SectionTitle>
          <div className="grid-2">
            <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",padding:"20px 22px" }}>
              <div style={{ fontSize:13,fontWeight:700 }}>Volume do Funil por Mês</div>
              <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:14 }}>Leads → MQLs → Processos → Propostas → Ganhos</div>
              <div style={{ position:"relative",height:250,overflow:"hidden" }}><canvas id="c-mes" /></div>
            </div>
            <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",padding:"20px 22px" }}>
              <div style={{ fontSize:13,fontWeight:700 }}>Taxa de Conversão por Etapa / Mês</div>
              <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:14 }}>Lead→MQL % · MQL→Processo % · Proposta→Ganho %</div>
              <div style={{ position:"relative",height:250,overflow:"hidden" }}><canvas id="c-taxa" /></div>
            </div>
          </div>

          {/* ── Mídia Paga ── */}
          <SectionTitle>Mídia Paga</SectionTitle>
          <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",padding:"20px 22px",marginBottom:20 }}>
            <div style={{ fontSize:13,fontWeight:700 }}>Investimento × Eficiência por Mês</div>
            <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:14 }}>Barras: R$ Meta + Google · Linhas: Leads totais · CPL e CPMql em R$</div>
            <div style={{ position:"relative",height:280,overflow:"hidden" }}><canvas id="c-invest" /></div>
          </div>
          <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",padding:"20px 22px" }}>
            <div style={{ fontSize:13,fontWeight:700 }}>CPL vs CPMql por Plataforma</div>
            <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:14 }}>Meta Ads (azul) e Google Ads (verde) — CPL sólido · CPMql tracejado</div>
            <div style={{ position:"relative",height:210,overflow:"hidden" }}><canvas id="c-cpl" /></div>
          </div>

          {/* ── Campanhas Table ── */}

          <SectionTitle>Detalhamento de Campanhas</SectionTitle>
          <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",overflow:"hidden" }}>
            <div className="camp-wrap">
              <table className="camp-table">
                <thead>
                  <tr>
                    {[["mes","Mês","sc0 th-left"],["status","Status","sc1 th-left"],["plataforma","Plataforma","sc2 th-left"],["campanha","Campanha","sc3 th-left"],
                      ["impressoes","Impressões",""],["cpc","$ Clique",""],["cliques","Cliques",""],["ctr","CTR",""],
                      ["leads","Leads",""],["cpl","$ Lead",""],["mqls","MQLs",""],
                      ["cpMql","$ MQL",""],["pctMql","% MQLs",""],["custo","Custo",""]].map(([col,label,cls])=>(
                      <th key={col} className={`${cls} ${campSort.col===col?"sort-"+campSort.dir:""}`}
                        onClick={()=>sortCamp(col)} style={cls.includes("th-left")?{ textAlign:"left" }:{}}>
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {campSorted.map((c,i)=>{
                    const st = c.status==="Ativo"?{cls:"st-g",txt:"● Ativo"}:c.status==="Pausado"?{cls:"st-a",txt:"⏸ Pausado"}:{cls:"st-n",txt:"—"};
                    const pc = c.pctMql>=50?"#10b981":c.pctMql>=20?"#f59e0b":"#ef4444";
                    return (
                      <tr key={i}>
                        <td className="sc0" style={{ textAlign:"left" }}>{c.mes}</td>
                        <td className="sc1" style={{ textAlign:"left" }}><span className={`st ${st.cls}`}>{st.txt}</span></td>
                        <td className="sc2" style={{ textAlign:"left" }}><span className={`pill ${c.plataforma==="Meta Ads"?"pill-meta":"pill-google"}`}>{c.plataforma==="Meta Ads"?"Meta":"Google"}</span></td>
                        <td className="sc3" style={{ textAlign:"left",fontSize:11,overflow:"hidden",textOverflow:"ellipsis" }} title={c.campanha}>{c.campanha}</td>
                        <td>{c.impressoes>0?n(c.impressoes):"—"}</td>
                        <td style={{ color:NAVY }}>{c.cpc>0?"R$\u00a0"+c.cpc.toFixed(2):"—"}</td>
                        <td>{c.cliques>0?n(c.cliques):"—"}</td>
                        <td style={{ color:"#6b7280" }}>{c.impressoes>0?(c.cliques/c.impressoes*100).toFixed(2)+"%":"—"}</td>
                        <td style={{ fontWeight:700,color:TEAL }}>{c.leads>0?c.leads:"—"}</td>
                        <td style={{ color:"#0a7a80" }}>{c.cpl>0?"R$\u00a0"+c.cpl.toFixed(2):"—"}</td>
                        <td>{c.mqls>0?c.mqls:"—"}</td>
                        <td style={{ color:NAVY }}>{c.cpMql>0?"R$\u00a0"+c.cpMql.toFixed(2):"—"}</td>
                        <td><div className="pct-wrap"><div className="pct-bar"><div className="pct-fill" style={{ width:`${Math.min(c.pctMql,100)}%`,background:pc }} /></div><span style={{ fontSize:11,fontWeight:700,color:pc,minWidth:34 }}>{c.pctMql}%</span></div></td>
                        <td style={{ fontWeight:600 }}>{brl(c.custo)}</td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr>
                    <td className="sc0" colSpan={4} style={{ textAlign:"left",fontSize:10,letterSpacing:".05em" }}>TOTAL · {campSorted.length} campanhas</td>
                    <td>{n(campTot.impressoes)}</td>
                    <td>{campTot.cliques>0?"R$\u00a0"+(campTot.custo/campTot.cliques).toFixed(2):"—"}</td>
                    <td>{n(campTot.cliques)}</td>
                    <td>{campTot.impressoes>0?(campTot.cliques/campTot.impressoes*100).toFixed(2)+"%":"—"}</td>
                    <td style={{ color:TEAL }}>{n(campTot.leads)}</td>
                    <td>{campTot.leads>0?brl(campTot.custo/campTot.leads):"—"}</td>
                    <td>{n(campTot.mqls)}</td>
                    <td>{campTot.mqls>0?brl(campTot.custo/campTot.mqls):"—"}</td>
                    <td>{campTot.leads>0?(campTot.mqls/campTot.leads*100).toFixed(1)+"%":"—"}</td>
                    <td>{brl(campTot.custo)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* ── Análise UTM ── */}
          <SectionTitle>Análise UTM</SectionTitle>
          {mes === "Abr/26" && (
            <div style={{ borderRadius:8,padding:"9px 14px",fontSize:12,lineHeight:1.5,marginBottom:16,background:"#fef3c7",border:"1px solid #fde68a" }}>
              ⚠️ <strong>Dados UTM de Abril/26</strong> ainda não disponíveis — exibindo acumulado Jan–Mar/26.
            </div>
          )}
          <div className="grid-2">
            {plat !== "Meta Ads" && (
              <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",overflow:"hidden" }}>
                <div style={{ padding:"20px 22px 0" }}>
                  <div style={{ fontSize:13,fontWeight:700 }}>Google Ads — Palavras-chave</div>
                  <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:14 }}>Performance por keyword · leads, MQLs, % MQL · {mes==="all"?"Jan–Mar/26":mes}</div>
                </div>
                <div style={{ overflowX:"auto" }}>
                  <table style={{ width:"100%",borderCollapse:"collapse",fontSize:12 }}>
                    <thead>
                      <tr>
                        <th style={{ ...thStyle,textAlign:"left" }}>Keyword</th>
                        <th style={thStyle}>Leads</th>
                        <th style={thStyle}>MQLs</th>
                        <th style={thStyle}>% MQL</th>
                      </tr>
                    </thead>
                    <tbody>
                      {kwData.length===0
                        ? <tr><td colSpan={4} className="no-data">Sem dados para o período selecionado</td></tr>
                        : kwData.map((k,i)=>(
                          <tr key={i} style={{ borderBottom:"1px solid #f1f5f9" }}>
                            <td style={{ ...tdStyle,textAlign:"left" }}>
                              {k.pctMql>=50 && <span className="pill" style={{ background:"#fef9c3",color:"#854d0e",marginRight:5 }}>🏅 branded</span>}
                              <span style={{ fontSize:12 }}>{k.kw}</span>
                            </td>
                            <td style={{ ...tdStyle,fontWeight:600 }}>{k.leads}</td>
                            <td style={tdStyle}>{k.mqls}</td>
                            <td style={tdStyle}>
                              <div className="bar-cell">
                                <div className="bar-bg"><div className="bar-fill" style={{ width:`${Math.min(k.pctMql,100)}%`,background:k.pctMql>=50?TEAL:"#3b82f6" }} /></div>
                                <span style={{ fontSize:11,fontWeight:700,color:k.pctMql>=50?TEAL:"#374151" }}>{k.pctMql}%</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {plat !== "Google Ads" && (
              <div style={{ background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,.06)",overflow:"hidden" }}>
                <div style={{ padding:"20px 22px 0" }}>
                  <div style={{ fontSize:13,fontWeight:700 }}>Meta Ads — Públicos / Grupos</div>
                  <div style={{ fontSize:11,color:"#6b7280",marginTop:2,marginBottom:14 }}>Performance por audiência · leads, MQLs, % MQL · {mes==="all"?"Jan–Mar/26":mes}</div>
                </div>
                <div style={{ overflowX:"auto" }}>
                  <table style={{ width:"100%",borderCollapse:"collapse",fontSize:12 }}>
                    <thead>
                      <tr>
                        <th style={{ ...thStyle,textAlign:"left" }}>Grupo / Audiência</th>
                        <th style={thStyle}>Leads</th>
                        <th style={thStyle}>MQLs</th>
                        <th style={thStyle}>% MQL</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gruposData.length===0
                        ? <tr><td colSpan={4} className="no-data">Sem dados para o período selecionado</td></tr>
                        : gruposData.map((g,i)=>(
                        <tr key={i} style={{ borderBottom:"1px solid #f1f5f9" }}>
                          <td style={{ ...tdStyle,textAlign:"left",fontSize:11,maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }} title={g.grupo}>{g.grupo}</td>
                          <td style={{ ...tdStyle,fontWeight:600 }}>{g.leads}</td>
                          <td style={tdStyle}>{g.mqls}</td>
                          <td style={tdStyle}>
                            <div className="bar-cell">
                              <div className="bar-bg"><div className="bar-fill" style={{ width:`${Math.min(g.pctMql,100)}%`,background:g.pctMql>=50?TEAL:NAVY }} /></div>
                              <span style={{ fontSize:11,fontWeight:700,color:g.pctMql>=50?TEAL:"#374151" }}>{g.pctMql}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          <div style={{ textAlign:"center",padding:18,color:"#6b7280",fontSize:11,marginTop:8 }}>
            JusCash Dashboard · Jan–Abr 2026 · Fonte: CRM Ploomes + Meta Ads + Google Ads
          </div>
        </div>
      )}

      {/* ── TAB: ANÁLISE ESTRATÉGICA ── */}
      {activeTab==="analise" && (
        <div className="dash-body">

          {/* Q1 — Funil por Canal com % Advogado */}
          <SectionTitle>Q1 — Funil por Canal de Origem</SectionTitle>
          <div style={{ background:"#fff",borderRadius:10,boxShadow:"0 1px 4px rgba(0,0,0,.08)",overflow:"hidden" }}>
            <div style={{ padding:"16px 20px 12px" }}>
              <div style={{ fontSize:14,fontWeight:700,color:NAVY }}>Funil Consolidado — Jan a Abr/2026 · {n(FUNIL_AGG["all|all"].leads)} leads · Fonte: CRM Ploomes</div>
              <div style={{ fontSize:11,color:"#6b7280",marginTop:2 }}>Inclui % Advogado (qualidade do lead) · Melhor canal por conversão final destacado em verde</div>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table className="funil-tbl">
                <thead>
                  <tr>
                    <th style={{ textAlign:"left",minWidth:170 }}>Canal</th>
                    <th>Leads</th>
                    <th style={{ color:TEAL }}>% Advogado</th>
                    <th>% Processo</th>
                    <th>% Proposta</th>
                    <th style={{ color:NAVY }}>% Ganhos</th>
                    <th>Destaque</th>
                  </tr>
                </thead>
                <tbody>
                  {CANAIS_CRM.sort((a,b)=>b.pctGanho-a.pctGanho).map((c,i)=>{
                    const isTop = c.pctGanho>=20;
                    const isLow = c.pctGanho<2;
                    const advChip = c.pctAdvogado>=90?"pct-hi":c.pctAdvogado>=60?"pct-md":"pct-lo";
                    const ganhoChip = c.pctGanho>=20?"pct-hi":c.pctGanho>=5?"pct-md":"pct-lo";
                    const nota = c.nome==="Recompra"?"⭐ Melhor ROI — custo zero de mídia (24,5% Lead→Ganho)":
                                 c.nome==="Contato Direto"?"⭐ 2º melhor canal — 13,3% Lead→Ganho":
                                 c.nome==="Contato reativo de lead"?"✓ Canal CRM histórico — 5,5% Lead→Ganho":
                                 c.nome==="Busca Paga (Meta+Google)"?"⚠️ Maior volume mas menor taxa — 1,1% Lead→Ganho":
                                 c.nome==="Reanálise Proativa"?"📋 Alta % advogado (99,7%) mas ganho baixo (1,3%)":"";
                    return (
                      <tr key={i} style={{ background:isTop?"#f0fdf4":isLow?"#fff7ed":"#fff" }}>
                        <td style={{ textAlign:"left",fontWeight:600,color:NAVY }}>{c.nome}</td>
                        <td style={{ fontWeight:700,color:TEAL }}>{n(c.leads)}</td>
                        <td><span className={`pct-chip ${advChip}`}>{c.pctAdvogado}%</span></td>
                        <td><span className="pct-chip pct-md">{c.pctProcesso}%</span></td>
                        <td><span className="pct-chip pct-md">{c.pctProposta}%</span></td>
                        <td><span className={`pct-chip ${ganhoChip}`} style={{ fontWeight:700 }}>{c.pctGanho}%</span></td>
                        <td style={{ fontSize:10,color:"#6b7280",textAlign:"left" }}>{nota}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div style={{ padding:"12px 20px",borderTop:"1px solid #f0f4f8",display:"flex",gap:24,flexWrap:"wrap" }}>
              {[
                { icon:"🏆", label:"Maior % Ganho", val:"Recompra (24,5%) — 22× mais eficiente que Busca Paga (1,1%)" },
                { icon:"⚠️", label:"Pior qualidade", val:"Busca Paga: 5.246 leads mas apenas 57 ganhos (1,09% taxa) — canal mais caro por ganho" },
                { icon:"📌", label:"Maior volume sem custo de mídia", val:"Contato Direto: 865 leads, 115 ganhos (13,3%) — canal CRM sem gasto em ads" },
              ].map((t,i)=>(
                <div key={i} style={{ flex:"1 1 220px",fontSize:11,color:"#374151",lineHeight:1.5 }}>
                  <span style={{ fontWeight:700,color:NAVY }}>{t.icon} {t.label}: </span>{t.val}
                </div>
              ))}
            </div>
          </div>

          {/* Q2 — Diagnóstico de Março */}
          <SectionTitle>Q2 — Diagnóstico de Março 2026</SectionTitle>
          <div style={{ background:"#fff",borderRadius:10,boxShadow:"0 1px 4px rgba(0,0,0,.08)",padding:"22px 24px" }}>
            <div style={{ display:"flex",gap:16,marginBottom:20,flexWrap:"wrap" }}>
              {[
                { mes:"Jan/26", leads:"2.077", ganhos:"96",  taxa:"4,6%", cor:"#6b7280" },
                { mes:"Fev/26", leads:"2.434", ganhos:"160", taxa:"6,6%", cor:"#10b981" },
                { mes:"Mar/26", leads:"3.617", ganhos:"124", taxa:"3,4%", cor:"#ef4444" },
                { mes:"Abr/26", leads:"502",   ganhos:"0",   taxa:"—",    cor:"#94a3b8" },
              ].map((m,i)=>(
                <div key={i} style={{ flex:"1 1 110px",background:"#f8fafc",borderRadius:8,padding:"12px 14px",borderTop:`3px solid ${m.cor}` }}>
                  <div style={{ fontSize:11,fontWeight:700,color:"#6b7280",marginBottom:4 }}>{m.mes}</div>
                  <div style={{ fontSize:18,fontWeight:800,color:NAVY }}>{m.leads}</div>
                  <div style={{ fontSize:10,color:"#9ca3af",marginBottom:2 }}>leads</div>
                  <div style={{ fontSize:13,fontWeight:700,color:m.cor }}>{m.taxa}</div>
                  <div style={{ fontSize:10,color:"#9ca3af" }}>Lead→Ganho</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize:13,fontWeight:700,color:NAVY,marginBottom:4 }}>⚠️ Março: maior volume, pior taxa — 3 hipóteses com dados</div>
            {[
              {
                n:"H1", cor:"#ef4444",
                title:"Diluição de qualidade — Meta Ads cresceu desproporcional ao mix",
                body:"Em março, Meta Ads gerou mais leads mas com apenas 30% de advogados qualificados vs 44% do Google. O investimento subiu 43% (R$10.949→R$15.641) mas a qualidade média do funil caiu porque o crescimento veio do canal de pior conversão.",
                dado:"📊 Dado: CRM mostra Busca Paga Google com 0,96% Lead→Ganho vs Meta 0,59%. Busca Paga foi de 1.333 (Fev) para 2.311 leads em Mar — 64% do volume total.",
                acao:"Cruzar coluna Origem + Mês no CRM para ver se Meta cresceu proporcionalmente mais que Google em março."
              },
              {
                n:"H2", cor:"#f59e0b",
                title:"Lag temporal — leads de março ainda estão amadurecendo no pipeline",
                body:"O ciclo médio entre lead e ganho envolve análise jurídica + proposta + aprovação: estimado em 3–5 semanas. Leads captados em 15/Mar teriam apenas 2 semanas até o fim do mês. Os 160 ganhos de fevereiro foram provavelmente gerados por leads de dezembro/janeiro.",
                dado:"📊 Dado: Abr/26 tem 502 leads e 0 ganhos registrados — ciclo ainda aberto. Confirma que a métrica de ganhos tem atraso estrutural.",
                acao:"Calcular tempo médio entre 'Data Criação' e 'Data Primeiro Ganho' no CRM por canal. Se lag médio >30 dias, março ainda vai converter em abril/maio."
              },
              {
                n:"H3", cor:"#8b5cf6",
                title:"Pmax diluiu qualidade — novo canal de menor intenção entrou em março",
                body:"Em março estreou a campanha GA - [Pmax] [Juscash] Geral com 213 leads e apenas 25,4% de MQL — pior que Search. Pmax distribui budget automaticamente por display e YouTube (menor intenção de compra), inflando volume sem qualidade proporcional.",
                dado:"📊 Dado: GA - Pmax = R$1.751 investido, 213 leads, 54 MQLs (25,4%). Search Honorários = R$2.016, 68 leads, 63 MQLs (92,6%). Mesmo custo, qualidade 3,6× diferente.",
                acao:"Segmentar leads de Pmax no CRM e comparar taxa de envio de processo vs Search. Se Pmax converte <15%, pausar ou restringir por placement."
              },
            ].map((h,i)=>(
              <div key={i} style={{ borderLeft:`4px solid ${h.cor}`,background:"#f8fafc",borderRadius:"0 8px 8px 0",padding:"12px 16px",marginBottom:10 }}>
                <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:4 }}>
                  <span style={{ fontSize:10,fontWeight:800,textTransform:"uppercase" as const,letterSpacing:".5px",color:h.cor }}>{h.n}</span>
                  <span style={{ fontSize:13,fontWeight:700,color:NAVY }}>{h.title}</span>
                </div>
                <div style={{ fontSize:12,color:"#4b5563",lineHeight:1.6,marginBottom:6 }}>{h.body}</div>
                <div style={{ fontSize:11,color:"#6b7280",paddingTop:6,borderTop:"1px solid #e2e8f0",marginBottom:4 }}>{h.dado}</div>
                <div style={{ fontSize:11,color:TEAL,fontWeight:600 }}>→ {h.acao}</div>
              </div>
            ))}
            <div style={{ marginTop:20,padding:"16px 20px",background:"#f0f9ff",borderRadius:8,border:"1px solid #bae6fd" }}>
              <div style={{ fontSize:12,fontWeight:700,color:NAVY,marginBottom:8 }}>📅 Dashboard Segunda-Feira — Lógica de Leitura</div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10 }}>
                {[
                  { icon:"1", txt:"CPL subiu >15% semana a semana? → pausar e testar novo criativo" },
                  { icon:"2", txt:"Campanha com % MQL <20% por 2 semanas → revisar segmentação" },
                  { icon:"3", txt:"Volume de Processos caiu sem queda de Leads → gargalo no comercial, não em mídia" },
                  { icon:"4", txt:"Recompra <15% do volume → mix piorando, ação comercial necessária" },
                ].map((t,i)=>(
                  <div key={i} style={{ display:"flex",gap:8,alignItems:"flex-start" }}>
                    <div style={{ minWidth:20,height:20,background:TEAL,color:"#fff",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,flexShrink:0 }}>{t.icon}</div>
                    <span style={{ fontSize:11,color:"#374151",lineHeight:1.5 }}>{t.txt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Q3 — Dados Adicionais */}
          <SectionTitle>Q3 — Dados Adicionais que Elevariam a Análise</SectionTitle>
          <div style={{ background:"#fff",borderRadius:10,boxShadow:"0 1px 4px rgba(0,0,0,.08)",padding:"22px 24px" }}>
            <div style={{ fontSize:11,color:"#6b7280",marginBottom:16 }}>5 gaps identificados nas bases fornecidas · ordenados por impacto analítico</div>
            {[
              { n:1, strong:"Valor da transação por ganho (ticket médio)", cor:NAVY,
                text:"380 ganhos registrados, mas sem valor por operação é impossível calcular ROAS real. Se Recompra gera R$80k por ganho e Busca Paga R$12k, o ROI por canal inverte completamente — Busca Paga pode ser lucrativa mesmo com 1,1% de conversão." },
              { n:2, strong:"Tempo de resposta do comercial por lead", cor:NAVY,
                text:"Leads de performance têm janela de contato de 5–15 minutos. Cruzar 'hora do lead' + 'hora do primeiro contato no CRM' revela se o gargalo é mídia ou operação comercial. Se o time demora >30 min para ligar, a campanha parece ruim quando o problema é atendimento." },
              { n:3, strong:"Timestamp de cada etapa do funil por lead", cor:NAVY,
                text:"Hoje não é possível separar 'lead perdido' de 'lead lento'. Com datas de transição Lead→MQL→Processo→Proposta→Ganho, calculamos o lag médio por canal e confirmamos ou descartamos a Hipótese 2 definitivamente." },
              { n:4, strong:"Frequência e CPM dos anúncios Meta por semana", cor:NAVY,
                text:"Sinal de saturação de audiência. Frequência >4 + CPM subindo indica que atingimos o limite de alcance qualificado — aumentar budget piora o resultado. Resolve a Hipótese 1 com dado direto da plataforma." },
              { n:5, strong:"Análise de criativo Meta: formato × fadiga (vídeo, card, carrossel)", cor:NAVY,
                text:"Saber que a campanha LeadAd gerou 3.119 leads não basta — precisamos saber qual formato teve melhor % MQL e em qual frequência o CTR começou a cair (fadiga). Um vídeo com frequência >4 costuma ter CTR 40% menor que no primeiro contato. Dado disponível via Meta Ads Manager (breakdowns por 'Ad Name' ou 'Creative')." },
            ].map((item,ii)=>(
              <div key={ii} style={{ display:"flex",gap:14,alignItems:"flex-start",padding:"12px 0",borderBottom:ii<4?"1px solid #f0f4f8":"none" }}>
                <div style={{ minWidth:28,height:28,background:NAVY,color:"#fff",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,flexShrink:0 }}>{item.n}</div>
                <div>
                  <strong style={{ display:"block",fontSize:12,fontWeight:700,color:NAVY,marginBottom:3 }}>{item.strong}</strong>
                  <span style={{ fontSize:11,color:"#6b7280",lineHeight:1.6 }}>{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
