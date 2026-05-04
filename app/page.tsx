"use client";

import { useState } from "react";

const MODELS: Record<string,{label:string;nuevoRetail:number;usadoMin:number;usadoMax:number;icloudMin:number;icloudMax:number;unlockUSD:number;}> = {
  iphone11:{label:"iPhone 11",nuevoRetail:380000,usadoMin:180000,usadoMax:220000,icloudMin:50000,icloudMax:80000,unlockUSD:28.95},
  iphone12:{label:"iPhone 12",nuevoRetail:450000,usadoMin:250000,usadoMax:280000,icloudMin:80000,icloudMax:120000,unlockUSD:33.95},
  iphone13:{label:"iPhone 13",nuevoRetail:550000,usadoMin:300000,usadoMax:340000,icloudMin:100000,icloudMax:150000,unlockUSD:33.95},
  iphone14:{label:"iPhone 14",nuevoRetail:640000,usadoMin:350000,usadoMax:400000,icloudMin:120000,icloudMax:180000,unlockUSD:33.95},
  iphone15:{label:"iPhone 15",nuevoRetail:780000,usadoMin:450000,usadoMax:500000,icloudMin:150000,icloudMax:220000,unlockUSD:33.95},
  iphone16:{label:"iPhone 16",nuevoRetail:870000,usadoMin:550000,usadoMax:620000,icloudMin:200000,icloudMax:280000,unlockUSD:33.95},
};

const USD_TO_CLP = 940;

function getVerdict(roi: number) {
  if (roi >= 80) return {verdict:"excelente",message:"¡Compra excelente! Margen muy alto, dale sin miedo.",color:"text-emerald-400",bg:"bg-emerald-500/10 border-emerald-500/30"};
  if (roi >= 50) return {verdict:"buena",message:"Buena compra. Margen sólido, vale la pena.",color:"text-sky-400",bg:"bg-sky-500/10 border-sky-500/30"};
  if (roi >= 25) return {verdict:"regular",message:"Margen justo. Intenta bajar el precio de compra un poco.",color:"text-amber-400",bg:"bg-amber-500/10 border-amber-500/30"};
  return {verdict:"mala",message:"No conviene. El precio de compra es muy alto, negocia a la baja.",color:"text-red-400",bg:"bg-red-500/10 border-red-500/30"};
}

function formatCLP(n: number) { return "$" + Math.round(n).toLocaleString("es-CL"); }

const LINKS = {
  verificacion: [
    {cat:"Blacklist Chile (GRATIS)",items:[
      {name:"Claro Chile",url:"https://www.clarochile.cl/personas/equipos/consulta-imei/"},
      {name:"Movistar Chile",url:"https://ww2.movistar.cl/terminos-regulaciones/multibanda-sae/"},
      {name:"Entel Chile",url:"http://entel.cl/nueva-normativa/"},
      {name:"VTR Chile",url:"https://vtr.com/productos/consulta-imei"},
      {name:"WOM Chile",url:"https://www.wom.cl/sello-multibandas/"},
    ]},
    {cat:"iCloud + Blacklist Internacional (GRATIS)",items:[
      {name:"IMEI24 — Blacklist",url:"https://imei24.com/blacklist_check/"},
      {name:"IMEI24 — iCloud/FMI",url:"https://imei24.com/check/activation_lock_status/"},
      {name:"IMEIpro — Blacklist",url:"https://www.imeipro.info/"},
      {name:"IMEIpro — iCloud",url:"https://www.imeipro.info/free-icloud-check.html"},
      {name:"IMEICheck — iCloud",url:"https://imeicheck.com/icloud-check"},
    ]},
  ],
  desbloqueo: [
    {name:"Apple Oficial (GRATIS con boleta)",url:"https://al-support.apple.com/"},
    {name:"IMEIUnlockSIM (~$19-34 USD)",url:"https://www.imeiunlocksim.com/unlock-phone/icloud-activation-lock-removal-services/"},
    {name:"Recuperar Apple ID (GRATIS)",url:"https://iforgot.apple.com/"},
  ],
};

export default function Home() {
  const [selectedModel, setSelectedModel] = useState("iphone14");
  const [precioCompra, setPrecioCompra] = useState<number|"">(""  );
  const [tipoVenta, setTipoVenta] = useState<"normal"|"revendedor">("normal");
  const model = MODELS[selectedModel];
  const unlockCLP = Math.round(model.unlockUSD * USD_TO_CLP);
  const compra = typeof precioCompra === "number" ? precioCompra : 0;
  const inversionTotal = compra + unlockCLP;
  const ventaMin = tipoVenta === "normal" ? model.usadoMin * 0.85 : model.usadoMin * 0.7;
  const ventaMax = tipoVenta === "normal" ? model.usadoMax * 0.95 : model.usadoMax * 0.8;
  const gananciaMin = ventaMin - inversionTotal;
  const gananciaMax = ventaMax - inversionTotal;
  const roiMin = inversionTotal > 0 ? (gananciaMin / inversionTotal) * 100 : 0;
  const roiMax = inversionTotal > 0 ? (gananciaMax / inversionTotal) * 100 : 0;
  const roiAvg = (roiMin + roiMax) / 2;
  const v = compra > 0 ? getVerdict(roiAvg) : null;
  const precioIdealMax = tipoVenta === "normal" ? Math.round((ventaMin/1.5)-unlockCLP) : Math.round((ventaMin/1.3)-unlockCLP);

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-gray-100">
      <header className="border-b border-white/5 bg-[#0d1224]">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-lg font-bold">📱</div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">iPhone iCloud Unlock Calculator</h1>
              <p className="text-xs text-gray-500 tracking-wide uppercase">Calculadora de ROI — Compra y Venta</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Calculator */}
        <section className="grid md:grid-cols-2 gap-6">
          {/* Input */}
          <div className="bg-[#111827] rounded-2xl border border-white/5 p-6 space-y-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-400">Datos de la compra</h2>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">Modelo del iPhone</label>
              <select value={selectedModel} onChange={(e)=>setSelectedModel(e.target.value)} className="w-full bg-[#1a2234] border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 appearance-none cursor-pointer">
                {Object.entries(MODELS).map(([key,m])=>(<option key={key} value={key}>{m.label} — Desbloqueo: ${m.unlockUSD} USD</option>))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">Precio de compra (CLP) — con iCloud Lock</label>
              <input type="number" value={precioCompra} onChange={(e)=>setPrecioCompra(e.target.value===""?"":Number(e.target.value))} placeholder={`Rango sugerido: ${formatCLP(model.icloudMin)} - ${formatCLP(model.icloudMax)}`} className="w-full bg-[#1a2234] border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 placeholder:text-gray-600" />
              <p className="text-[11px] text-gray-500 mt-1">Precio típico con iCloud Lock: {formatCLP(model.icloudMin)} — {formatCLP(model.icloudMax)}</p>
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">¿A quién le vendes?</label>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={()=>setTipoVenta("normal")} className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${tipoVenta==="normal"?"bg-teal-500/20 border border-teal-500/40 text-teal-300":"bg-[#1a2234] border border-white/10 text-gray-400 hover:border-white/20"}`}>Persona normal</button>
                <button onClick={()=>setTipoVenta("revendedor")} className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${tipoVenta==="revendedor"?"bg-teal-500/20 border border-teal-500/40 text-teal-300":"bg-[#1a2234] border border-white/10 text-gray-400 hover:border-white/20"}`}>Revendedor (rápido)</button>
              </div>
              <p className="text-[11px] text-gray-500 mt-1">{tipoVenta==="normal"?"Más margen pero toma más tiempo vender":"Menos margen pero vendes al instante"}</p>
            </div>
            <div className="bg-[#1a2234] rounded-xl p-4 space-y-2">
              <p className="text-xs text-gray-400"><span className="text-gray-500">Precio nuevo retail:</span> <span className="text-white font-medium">{formatCLP(model.nuevoRetail)}</span></p>
              <p className="text-xs text-gray-400"><span className="text-gray-500">Usado desbloqueado:</span> <span className="text-white font-medium">{formatCLP(model.usadoMin)} — {formatCLP(model.usadoMax)}</span></p>
              <p className="text-xs text-gray-400"><span className="text-gray-500">Costo desbloqueo:</span> <span className="text-teal-400 font-medium">${model.unlockUSD} USD ≈ {formatCLP(unlockCLP)}</span></p>
            </div>
          </div>

          {/* Results */}
          <div className="bg-[#111827] rounded-2xl border border-white/5 p-6 space-y-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-400">Resultado</h2>
            {compra > 0 ? (
              <>
                {v && (<div className={`rounded-xl border p-4 ${v.bg}`}><p className={`text-lg font-bold ${v.color}`}>{v.verdict==="excelente"&&"🟢"}{v.verdict==="buena"&&"🔵"}{v.verdict==="regular"&&"🟡"}{v.verdict==="mala"&&"🔴"} {v.verdict.toUpperCase()}</p><p className="text-sm text-gray-300 mt-1">{v.message}</p></div>)}
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-white/5"><span className="text-sm text-gray-400">Compra del iPhone</span><span className="text-sm font-medium">{formatCLP(compra)}</span></div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5"><span className="text-sm text-gray-400">Costo desbloqueo</span><span className="text-sm font-medium">{formatCLP(unlockCLP)}</span></div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5"><span className="text-sm text-gray-400 font-semibold">Inversión total</span><span className="text-sm font-bold text-white">{formatCLP(inversionTotal)}</span></div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5"><span className="text-sm text-gray-400">Precio de venta estimado</span><span className="text-sm font-medium">{formatCLP(ventaMin)} — {formatCLP(ventaMax)}</span></div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5"><span className="text-sm text-gray-400">Ganancia estimada</span><span className={`text-sm font-bold ${gananciaMin>=0?"text-emerald-400":"text-red-400"}`}>{formatCLP(gananciaMin)} — {formatCLP(gananciaMax)}</span></div>
                  <div className="flex justify-between items-center py-2"><span className="text-sm text-gray-400 font-semibold">ROI</span><span className={`text-lg font-bold ${v?.color}`}>{roiMin.toFixed(0)}% — {roiMax.toFixed(0)}%</span></div>
                </div>
                {v && (v.verdict==="regular"||v.verdict==="mala") && (<div className="bg-[#1a2234] rounded-xl p-4"><p className="text-xs text-gray-400">💡 <span className="text-white font-medium">Precio ideal de compra:</span> máximo {formatCLP(Math.max(precioIdealMax,0))} para tener un ROI de al menos {tipoVenta==="normal"?"50%":"30%"}</p></div>)}
                <div className="bg-[#1a2234] rounded-xl p-4 space-y-2">
                  <p className="text-xs font-semibold text-gray-300 uppercase tracking-wide">Proyección mensual</p>
                  {[5,10,20].map((qty)=>(<div key={qty} className="flex justify-between text-xs text-gray-400"><span>{qty} iPhones/mes</span><span className="text-emerald-400 font-medium">{formatCLP(((gananciaMin+gananciaMax)/2)*qty)} ganancia</span></div>))}
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600 text-sm">Ingresa el precio de compra para ver el análisis</div>
            )}
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#111827] rounded-2xl border border-white/5 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-400 mb-5">Proceso de verificación — Paso a paso</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[{step:"1",title:"Obtener IMEI",desc:"Toca el ícono \"i\" en la pantalla de Activation Lock, o marca *#06#, o revisa la bandeja del SIM."},{step:"2",title:"Verificar Blacklist + iCloud",desc:"Consulta en operadora chilena + imei24.com. Ambos deben salir CLEAN."},{step:"3",title:"Desbloquear y vender",desc:"Si todo sale CLEAN, compra → desbloquea en IMEIUnlockSIM (24-72hrs) → vende."}].map((s)=>(<div key={s.step} className="bg-[#1a2234] rounded-xl p-4 space-y-2"><div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400 font-bold text-sm">{s.step}</div><p className="text-sm font-semibold text-white">{s.title}</p><p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p></div>))}
          </div>
          <div className="mt-5 bg-[#1a2234] rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-300 mb-3 uppercase tracking-wide">Regla de decisión rápida</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="flex items-start gap-2 bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-3"><span className="text-emerald-400 text-lg">✓</span><div><p className="text-xs font-semibold text-emerald-400">COMPRAR</p><p className="text-xs text-gray-400">Blacklist CLEAN + iCloud CLEAN + FMI ON</p></div></div>
              <div className="flex items-start gap-2 bg-red-500/5 border border-red-500/20 rounded-lg p-3"><span className="text-red-400 text-lg">✗</span><div><p className="text-xs font-semibold text-red-400">NO COMPRAR</p><p className="text-xs text-gray-400">Blacklist BLACKLISTED o iCloud LOST o vendedor no da IMEI</p></div></div>
            </div>
          </div>
        </section>

        {/* Links */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#111827] rounded-2xl border border-white/5 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-400 mb-4">🔍 Links de verificación (GRATIS)</h2>
            <div className="space-y-5">
              {LINKS.verificacion.map((cat)=>(<div key={cat.cat}><p className="text-xs font-semibold text-gray-300 mb-2">{cat.cat}</p><div className="space-y-1">{cat.items.map((item)=>(<a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-[#1a2234] hover:bg-[#1e2840] rounded-lg px-3 py-2 transition-colors group"><span className="text-xs text-gray-300 group-hover:text-teal-300">{item.name}</span><span className="text-[10px] text-gray-600 group-hover:text-gray-400">↗</span></a>))}</div></div>))}
            </div>
          </div>
          <div className="bg-[#111827] rounded-2xl border border-white/5 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-400 mb-4">🔓 Links de desbloqueo</h2>
            <div className="space-y-1 mb-6">{LINKS.desbloqueo.map((item)=>(<a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-[#1a2234] hover:bg-[#1e2840] rounded-lg px-3 py-2.5 transition-colors group"><span className="text-xs text-gray-300 group-hover:text-teal-300">{item.name}</span><span className="text-[10px] text-gray-600 group-hover:text-gray-400">↗</span></a>))}</div>
            <h3 className="text-xs font-semibold text-gray-300 mb-3 uppercase tracking-wide">Precios IMEIUnlockSIM por modelo</h3>
            <div className="space-y-1">
              {[{range:"iPhone X y anteriores",price:"$18.95 USD"},{range:"iPhone XR / XS / 11",price:"$28.95 USD"},{range:"iPhone 12 / 13 / 14 / 15 / 16",price:"$33.95 USD"},{range:"iPad / Apple Watch",price:"$18.95 USD"}].map((p)=>(<div key={p.range} className="flex items-center justify-between bg-[#1a2234] rounded-lg px-3 py-2"><span className="text-xs text-gray-400">{p.range}</span><span className="text-xs text-teal-400 font-medium">{p.price}</span></div>))}
            </div>
            <div className="mt-4 bg-amber-500/5 border border-amber-500/20 rounded-xl p-3"><p className="text-xs text-gray-400"><span className="text-amber-400 font-semibold">TIP:</span> Haz un video review en YouTube después del desbloqueo y envíalo a IMEIUnlockSIM para obtener <span className="text-white font-medium">25% de descuento</span>.</p></div>
          </div>
        </section>

        <footer className="text-center py-6 border-t border-white/5"><p className="text-xs text-gray-600">jqsystem — Calculadora de ROI para iPhone iCloud Unlock — 2026</p><p className="text-[10px] text-gray-700 mt-1">Precios referenciales del mercado chileno. Verifica siempre antes de comprar.</p></footer>
      </main>
    </div>
  );
}
