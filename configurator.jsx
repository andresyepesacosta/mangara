// Configurator.jsx — Mangara torta personalizada
// Live SVG preview + downloadable order card + WhatsApp share

const TIERS = [
  { id: 1, label: 'Un piso', servings: '8–30 porciones' },
  { id: 2, label: 'Dos pisos', servings: '30–60 porciones' },
];

const CAKE_HEIGHTS = [
  { id: 'baja', label: 'Baja', desc: 'Mayor diámetro, menor altura' },
  { id: 'alta', label: 'Alta', desc: 'Menor diámetro, mayor altura' },
];

const SHAPES = [
  { id: 'round',  label: 'Redonda' },
  { id: 'square', label: 'Cuadrada' },
  { id: 'heart',  label: 'Corazón' },
];

const SIZES = [
  { id: 'xs', label: '15 cm', servings: '8–10 porciones' },
  { id: 's',  label: '20 cm', servings: '15–18 porciones' },
  { id: 'm',  label: '25 cm', servings: '25–30 porciones' },
  { id: 'l',  label: '30 cm', servings: '40–50 porciones' },
];

const SPONGES = [
  'Vainilla francesa', 'Chocolate belga', 'Red velvet',
  'Zanahoria', 'Limón con amapola', 'Almendra', 'Pistacho',
];

const FILLINGS = [
  'Buttercream de vainilla', 'Ganache de chocolate', 'Dulce de leche',
  'Frutos rojos', 'Crema de maracuyá', 'Lemon curd',
  'Crema de café', 'Nutella',
];

const COVERINGS = [
  { id: 'fondant',     label: 'Fondant' },
  { id: 'buttercream', label: 'Buttercream' },
  { id: 'ganache',     label: 'Ganache espejo' },
  { id: 'naked',       label: 'Naked cake' },
];

const COLORS = [
  { id: 'ivory',  label: 'Marfil',     hex: '#f5ede0' },
  { id: 'blush',  label: 'Rubor',      hex: '#f5b5a0' },
  { id: 'coral',  label: 'Coral',      hex: '#e89882' },
  { id: 'rose',   label: 'Rosa antiguo',hex: '#d99cae' },
  { id: 'sage',   label: 'Salvia',     hex: '#a8b89a' },
  { id: 'sand',   label: 'Arena',      hex: '#d4b896' },
  { id: 'mocha',  label: 'Mocha',      hex: '#7a4e3f' },
  { id: 'midnight',label:'Medianoche', hex: '#2a3142' },
];

const STYLES = [
  { id: 'florals',   label: 'Flores frescas' },
  { id: 'minimal',   label: 'Minimalista' },
  { id: 'painted',   label: 'Acuarela pintada' },
  { id: 'textured',  label: 'Texturas en buttercream' },
  { id: 'gilded',    label: 'Detalles dorados' },
  { id: 'themed',    label: 'Temático' },
];

// ─── Live SVG preview ────────────────────────────────────────────────────
function CakePreview({ tiers, shape, color, covering, style: deco, topper, cakeHeight }){
  // tier widths (front view) — baja = wider+shorter, alta = narrower+taller
  const isBaja = cakeHeight === 'baja';
  const baseW = isBaja ? 250 : 190;
  const tierH = isBaja ? 55 : 90;
  const widths = tiers === 1 ? [baseW]
              : [baseW, baseW * 0.66];

  // covering color treatment
  const isNaked = covering === 'naked';
  const isGanache = covering === 'ganache';
  const fillColor = isNaked
    ? '#f5ede0'
    : color;
  const strokeColor = '#3a2a26';

  // shape modifies bottom rendering
  const cornerR = shape === 'square' ? 4 : shape === 'heart' ? 18 : 14;

  // build cake from bottom up
  let yCursor = 320;
  const tierShapes = [];
  for (let i = 0; i < tiers; i++){
    const w = widths[i];
    const x = (400 - w) / 2;
    const y = yCursor - tierH;
    tierShapes.push({ x, y, w, h: tierH, idx: i });
    yCursor = y;
  }

  // texture pattern based on style
  const showFlowers = deco === 'florals';
  const showPainted = deco === 'painted';
  const showTexture = deco === 'textured';
  const showGilded  = deco === 'gilded';
  const showMinimal = deco === 'minimal';

  return (
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{width:'100%', height:'100%'}}>
      <defs>
        <linearGradient id="cakeShade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"  stopColor="rgba(255,255,255,0.5)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0.08)"/>
        </linearGradient>
        <pattern id="texturePat" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
          <path d="M0,3 L6,3" stroke="rgba(0,0,0,0.08)" strokeWidth="1"/>
        </pattern>
        <pattern id="nakedPat" patternUnits="userSpaceOnUse" width="100" height="14">
          <rect width="100" height="14" fill="#f5ede0"/>
          <rect width="100" height="3" y="6" fill="#7a4e3f" opacity="0.18"/>
          <rect width="100" height="2" y="11" fill="#e89882" opacity="0.4"/>
        </pattern>
        <radialGradient id="topShine" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="rgba(255,255,255,0.6)"/>
          <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>

      {/* shadow */}
      <ellipse cx="200" cy="332" rx={widths[0]*0.6} ry="6" fill="rgba(0,0,0,0.12)"/>

      {/* tiers */}
      {tierShapes.map(t => {
        const fill = isNaked ? 'url(#nakedPat)' : fillColor;
        return (
          <g key={t.idx}>
            {/* tier body */}
            <rect x={t.x} y={t.y} width={t.w} height={t.h}
                  rx={cornerR} ry={cornerR}
                  fill={fill}
                  stroke={strokeColor} strokeWidth="0.8" strokeOpacity="0.25"/>
            {/* top oval (the "plate" of cake) */}
            <ellipse cx={t.x + t.w/2} cy={t.y} rx={t.w/2} ry="6"
                     fill={isNaked ? '#f5ede0' : fillColor}
                     stroke={strokeColor} strokeWidth="0.8" strokeOpacity="0.3"/>
            {/* shading */}
            <rect x={t.x} y={t.y} width={t.w} height={t.h}
                  rx={cornerR} ry={cornerR}
                  fill="url(#cakeShade)" opacity="0.5"/>
            {/* texture style */}
            {showTexture && (
              <rect x={t.x} y={t.y+2} width={t.w} height={t.h-2}
                    rx={cornerR} ry={cornerR} fill="url(#texturePat)"/>
            )}
            {showPainted && (
              <g opacity="0.5">
                <ellipse cx={t.x+t.w*0.3} cy={t.y+t.h*0.4} rx={t.w*0.18} ry={t.h*0.25}
                         fill={shadeColor(color, -15)}/>
                <ellipse cx={t.x+t.w*0.7} cy={t.y+t.h*0.55} rx={t.w*0.14} ry={t.h*0.2}
                         fill={shadeColor(color, +20)}/>
              </g>
            )}
            {showGilded && (
              <g>
                {/* gold drip */}
                <path d={`M ${t.x} ${t.y+4} Q ${t.x+t.w*0.15} ${t.y+t.h*0.35} ${t.x+t.w*0.25} ${t.y+8} Q ${t.x+t.w*0.4} ${t.y+t.h*0.5} ${t.x+t.w*0.55} ${t.y+12} Q ${t.x+t.w*0.7} ${t.y+t.h*0.4} ${t.x+t.w*0.85} ${t.y+10} Q ${t.x+t.w*0.95} ${t.y+t.h*0.3} ${t.x+t.w} ${t.y+4}`}
                      fill="#d4a574" opacity="0.85"/>
                <ellipse cx={t.x + t.w/2} cy={t.y} rx={t.w/2} ry="6" fill="#d4a574" opacity="0.9"/>
              </g>
            )}
          </g>
        );
      })}

      {/* decorations on top tier */}
      {(() => {
        const top = tierShapes[tierShapes.length-1];
        if (!top) return null;
        const cx = top.x + top.w/2;
        const cy = top.y;
        return (
          <g>
            {showFlowers && (
              <g>
                {[0, 0.25, 0.5, 0.75, 1].map((p,i) => {
                  const fx = top.x + 8 + (top.w - 16) * p;
                  const fy = cy - 4 - Math.sin(p * Math.PI) * 8;
                  return <Flower key={i} cx={fx} cy={fy} r={6 + (i%2)*2}/>;
                })}
                {/* cascading flower on side */}
                <Flower cx={top.x + 12} cy={cy + 18} r={7}/>
                <Flower cx={top.x + 22} cy={cy + 32} r={5}/>
                {tiers > 1 && <Flower cx={tierShapes[0].x + tierShapes[0].w - 14} cy={tierShapes[0].y + 16} r={6}/>}
              </g>
            )}
            {showMinimal && (
              <g opacity="0.85">
                <circle cx={cx - 8} cy={cy - 6} r="2.5" fill="#d4a574"/>
                <circle cx={cx + 4} cy={cy - 4} r="1.8" fill="#d4a574"/>
                <circle cx={cx + 12} cy={cy - 7} r="2.2" fill="#d4a574"/>
              </g>
            )}
            {/* topper */}
            {topper && (
              <g>
                <line x1={cx} y1={cy - 8} x2={cx} y2={cy - 38}
                      stroke="#3a2a26" strokeWidth="0.8" opacity="0.6"/>
                <rect x={cx - 38} y={cy - 56} width="76" height="22" rx="2"
                      fill="#fdfaf6" stroke="#3a2a26" strokeWidth="0.8" strokeOpacity="0.4"/>
                <text x={cx} y={cy - 41}
                      fontFamily="Fraunces, serif"
                      fontStyle="italic"
                      fontSize="11"
                      fill="#3a2a26"
                      textAnchor="middle">{truncate(topper, 14)}</text>
              </g>
            )}
            {/* tiny butterfly nod to logo */}
            <g transform={`translate(${tierShapes[0].x + 8}, ${tierShapes[0].y + tierShapes[0].h - 8})`}>
              <ButterflyMark/>
            </g>
          </g>
        );
      })()}

      {/* heart shape topper if shape=heart */}
      {shape === 'heart' && tierShapes.map((t,i) => (
        <g key={`h-${i}`} opacity="0.5">
          <path d={`M ${t.x+t.w/2} ${t.y - 2} c -3 -8 -14 -6 -14 2 c 0 6 14 12 14 12 c 0 0 14 -6 14 -12 c 0 -8 -11 -10 -14 -2 z`}
                fill={shadeColor(color, -10)} opacity="0.4"/>
        </g>
      ))}
    </svg>
  );
}

function Flower({cx, cy, r}){
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {[0,1,2,3,4].map(i => (
        <ellipse key={i}
          cx="0" cy={-r*0.5}
          rx={r*0.45} ry={r*0.65}
          fill="#fdfaf6" stroke="#c97560" strokeWidth="0.5"
          transform={`rotate(${i*72})`}/>
      ))}
      <circle cx="0" cy="0" r={r*0.28} fill="#d4a574"/>
    </g>
  );
}

function ButterflyMark(){
  return (
    <g opacity="0.5">
      <path d="M 0 0 Q -5 -4 -10 -2 Q -12 2 -8 4 Q -3 3 0 0" fill="none" stroke="#c97560" strokeWidth="0.6"/>
      <path d="M 0 0 Q 5 -4 10 -2 Q 12 2 8 4 Q 3 3 0 0" fill="none" stroke="#c97560" strokeWidth="0.6"/>
    </g>
  );
}

function shadeColor(hex, percent){
  // simple lighten/darken
  const num = parseInt(hex.replace('#',''),16);
  let r = (num >> 16) + percent;
  let g = ((num >> 8) & 0x00FF) + percent;
  let b = (num & 0x0000FF) + percent;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return '#' + ((r<<16) | (g<<8) | b).toString(16).padStart(6,'0');
}

function truncate(s, n){ return s.length > n ? s.slice(0,n)+'…' : s; }

// ─── Configurator main component ─────────────────────────────────────────
function Configurator({ whatsappNumber }){
  const [tiers, setTiers]       = React.useState(1);
  const [cakeHeight, setCakeHeight] = React.useState('alta');
  const [shape, setShape]       = React.useState('round');
  const [size, setSize]         = React.useState('m');
  const [sponge, setSponge]     = React.useState('Vainilla francesa');
  const [filling, setFilling]   = React.useState('Frutos rojos');
  const [covering, setCovering] = React.useState('buttercream');
  const [color, setColor]       = React.useState(COLORS[1]);
  const [deco, setDeco]         = React.useState('florals');
  const [topper, setTopper]     = React.useState('');
  const [date, setDate]         = React.useState('');
  const [notes, setNotes]       = React.useState('');
  const [refImage, setRefImage] = React.useState(null);
  const [refImagePreview, setRefImagePreview] = React.useState(null);
  const [toast, setToast]       = React.useState('');

  const handleRefImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setRefImage(file);
    const reader = new FileReader();
    reader.onload = (ev) => setRefImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  };
  const removeRefImage = () => { setRefImage(null); setRefImagePreview(null); };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  const sizeData = SIZES.find(s => s.id === size);
  const tierData = TIERS.find(t => t.id === tiers);
  const shapeLabel = SHAPES.find(s => s.id === shape).label;
  const coveringLabel = COVERINGS.find(c => c.id === covering).label;
  const decoLabel = STYLES.find(s => s.id === deco).label;

  const heightData = CAKE_HEIGHTS.find(h => h.id === cakeHeight);

  const buildSummary = () => `🍰 *Pedido Mangara Repostería*

• Pisos: ${tierData.label} (${tierData.servings})
• Tipo: ${heightData.label} (${heightData.desc})
• Tamaño base: ${sizeData.label} · ${sizeData.servings}
• Forma: ${shapeLabel}
• Bizcocho: ${sponge}
• Relleno: ${filling}
• Cobertura: ${coveringLabel}
• Color: ${color.label}
• Estilo: ${decoLabel}${topper ? `\n• Topper: "${topper}"` : ''}${date ? `\n• Fecha: ${date}` : ''}${refImage ? `\n• Referencia: Imagen adjunta (la envío aparte)` : ''}${notes ? `\n\n📝 Notas: ${notes}` : ''}

¿Cuándo podríamos confirmar?`;

  const handleCopy = () => {
    navigator.clipboard.writeText(buildSummary())
      .then(() => showToast('Mensaje copiado ✓'))
      .catch(() => showToast('No se pudo copiar'));
  };

  const handleWhatsApp = async () => {
    if (refImagePreview) {
      // Download image first so user can attach it in WhatsApp
      showToast('Descargando ficha con referencia…');
      try {
        const dataUrl = await renderOrderImage({
          tiers, cakeHeight, shape, size, sizeData, tierData, sponge, filling,
          covering, coveringLabel, color, deco, decoLabel, topper, date, notes, heightData,
          refImagePreview,
        });
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `mangara-pedido-${Date.now()}.png`;
        a.click();
        await new Promise(r => setTimeout(r, 800));
      } catch(e) { console.error(e); }
    }
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(buildSummary())}`;
    window.open(url, '_blank');
  };

  const handleDownload = async () => {
    showToast('Generando imagen…');
    try {
      const dataUrl = await renderOrderImage({
        tiers, cakeHeight, shape, size, sizeData, tierData, sponge, filling,
        covering, coveringLabel, color, deco, decoLabel, topper, date, notes, heightData,
        refImagePreview,
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `mangara-pedido-${Date.now()}.png`;
      a.click();
      showToast('Imagen descargada ✓');
    } catch (e) {
      console.error(e);
      showToast('Error al generar');
    }
  };

  return (
    <div className="config-shell">
      {/* OPTIONS */}
      <div className="config-options">
        <Step n="01" title="Pisos">
          <div className="opt-grid">
            {TIERS.map(t => (
              <button key={t.id}
                className={`opt-chip ${tiers===t.id?'active':''}`}
                onClick={() => setTiers(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </Step>

        <Step n="02" title="Tipo de torta">
          <div className="opt-grid">
            {CAKE_HEIGHTS.map(h => (
              <button key={h.id}
                className={`opt-chip ${cakeHeight===h.id?'active':''}`}
                onClick={() => setCakeHeight(h.id)}>
                {h.label} <span style={{opacity:0.6, fontSize:11}}>· {h.desc}</span>
              </button>
            ))}
          </div>
        </Step>

        <Step n="03" title="Forma">
          <div className="opt-grid">
            {SHAPES.map(s => (
              <button key={s.id}
                className={`opt-chip ${shape===s.id?'active':''}`}
                onClick={() => setShape(s.id)}>{s.label}</button>
            ))}
          </div>
        </Step>

        <Step n="04" title="Tamaño base">
          <div className="opt-grid">
            {SIZES.map(s => (
              <button key={s.id}
                className={`opt-chip ${size===s.id?'active':''}`}
                onClick={() => setSize(s.id)}>
                {s.label} <span style={{opacity:0.6, fontSize:11}}>· {s.servings}</span>
              </button>
            ))}
          </div>
        </Step>

        <Step n="05" title="Bizcocho">
          <div className="opt-grid">
            {SPONGES.map(s => (
              <button key={s}
                className={`opt-chip ${sponge===s?'active':''}`}
                onClick={() => setSponge(s)}>{s}</button>
            ))}
          </div>
        </Step>

        <Step n="06" title="Relleno">
          <div className="opt-grid">
            {FILLINGS.map(f => (
              <button key={f}
                className={`opt-chip ${filling===f?'active':''}`}
                onClick={() => setFilling(f)}>{f}</button>
            ))}
          </div>
        </Step>

        <Step n="07" title="Cobertura">
          <div className="opt-grid">
            {COVERINGS.map(c => (
              <button key={c.id}
                className={`opt-chip ${covering===c.id?'active':''}`}
                onClick={() => setCovering(c.id)}>{c.label}</button>
            ))}
          </div>
        </Step>

        <Step n="08" title="Color principal">
          <div className="opt-grid">
            {COLORS.map(c => (
              <button key={c.id}
                className={`opt-chip ${color.id===c.id?'active':''}`}
                onClick={() => setColor(c)}>
                <span className="swatch" style={{background:c.hex}}></span>
                {c.label}
              </button>
            ))}
          </div>
        </Step>

        <Step n="09" title="Estilo de decoración">
          <div className="opt-grid">
            {STYLES.map(s => (
              <button key={s.id}
                className={`opt-chip ${deco===s.id?'active':''}`}
                onClick={() => setDeco(s.id)}>{s.label}</button>
            ))}
          </div>
        </Step>

        <Step n="10" title="Topper / mensaje">
          <input className="opt-input"
                 placeholder='ej. "Felices 30, María"'
                 value={topper}
                 maxLength={32}
                 onChange={e => setTopper(e.target.value)}/>
        </Step>

        <Step n="11" title="Fecha de entrega">
          <input className="opt-input" type="date"
                 value={date}
                 onChange={e => setDate(e.target.value)}/>
        </Step>

        <Step n="12" title="Imagen de referencia">
          <p style={{fontSize:13, color:'var(--ink-mute)', margin:'0 0 10px', lineHeight:1.5}}>
            ¿Tienes una foto de la torta que sueñas? Súbela aquí. También puedes visitar
            nuestro <a href="https://www.instagram.com/mangara.reposteria/" target="_blank" rel="noopener"
            style={{color:'var(--coral-dark)', textDecoration:'underline'}}>Instagram @mangara.reposteria</a> para
            más inspiración.
          </p>
          {refImagePreview ? (
            <div style={{position:'relative', display:'inline-block'}}>
              <img src={refImagePreview} alt="Referencia"
                   style={{maxWidth:'100%', maxHeight:200, borderRadius:8, border:'1px solid var(--line)'}}/>
              <button onClick={removeRefImage}
                style={{position:'absolute', top:6, right:6, background:'var(--ink-soft)', color:'#fff',
                  width:24, height:24, borderRadius:'50%', fontSize:13, display:'flex',
                  alignItems:'center', justifyContent:'center', border:0, cursor:'pointer'}}>✕</button>
            </div>
          ) : (
            <label style={{display:'flex', flexDirection:'column', alignItems:'center', gap:10,
              padding:'28px 20px', border:'2px dashed var(--line)', borderRadius:8,
              cursor:'pointer', transition:'border-color .2s'}}
              onMouseOver={e => e.currentTarget.style.borderColor='var(--coral-deep)'}
              onMouseOut={e => e.currentTarget.style.borderColor='var(--line)'}>
              <span style={{fontSize:28, lineHeight:1, opacity:0.5}}>📷</span>
              <span style={{fontSize:13, color:'var(--ink-mute)'}}>Arrastra o haz clic para subir</span>
              <input type="file" accept="image/*" onChange={handleRefImage}
                     style={{display:'none'}}/>
            </label>
          )}
        </Step>

        <Step n="13" title="Notas adicionales">
          <textarea className="opt-textarea"
                    placeholder="Alergias, referencias, paleta de la fiesta, hora de entrega…"
                    value={notes}
                    maxLength={200}
                    onChange={e => setNotes(e.target.value)}/>
          <span style={{fontSize:11, color:'var(--ink-mute)', textAlign:'right', display:'block', marginTop:4}}>{notes.length}/200</span>
        </Step>
      </div>

      {/* PREVIEW */}
      <div className="config-preview">
        <div className="preview-canvas">
          <CakePreview
            tiers={tiers}
            cakeHeight={cakeHeight}
            shape={shape}
            color={color.hex}
            covering={covering}
            style={deco}
            topper={topper}/>
        </div>

        <div className="preview-summary">
          <Row k="Pisos"      v={tierData.label}/>
          <Row k="Tipo"       v={`${heightData.label} · ${heightData.desc}`}/>
          <Row k="Tamaño"     v={`${sizeData.label} · ${sizeData.servings}`}/>
          <Row k="Forma"      v={shapeLabel}/>
          <Row k="Cobertura"  v={coveringLabel}/>
          <Row k="Bizcocho"   v={sponge}/>
          <Row k="Relleno"    v={filling}/>
          <Row k="Color"      v={color.label}/>
          <Row k="Estilo"     v={decoLabel}/>
          {topper && <Row k="Topper" v={`"${topper}"`}/>}
          {date && <Row k="Entrega" v={formatDate(date)}/>}
          {refImagePreview && <Row k="Referencia" v="Imagen adjunta ✓"/>}
        </div>

        <div className="preview-cta">
          <button className="btn btn-primary" onClick={handleDownload}>
            Descargar pedido <span className="btn-arrow">↓</span>
          </button>
          <button className="btn btn-coral" onClick={handleWhatsApp}>
            Enviar por WhatsApp <span className="btn-arrow">→</span>
          </button>
          <button className="btn btn-ghost" onClick={handleCopy}>
            Copiar mensaje
          </button>
        </div>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function Step({ n, title, children }){
  return (
    <div className="config-step">
      <div className="config-step-head">
        <span className="config-step-num">Paso {n}</span>
      </div>
      <h3 className="config-step-title" style={{marginBottom:14}}>{title}</h3>
      {children}
    </div>
  );
}

function Row({k, v}){
  return (
    <div className="row">
      <span className="k">{k}</span>
      <span className="v">{v}</span>
    </div>
  );
}

function formatDate(iso){
  if (!iso) return '';
  const d = new Date(iso + 'T00:00');
  return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ─── Order image renderer (Canvas) ──────────────────────────────────────
async function renderOrderImage(state){
  const hasRef = !!state.refImagePreview;
  const hasNotes = !!state.notes;
  let H = 1350;
  if (hasRef) H += 350;
  if (hasNotes) H += 100;
  const W = 1080;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');

  // BG
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#fdfaf6');
  bg.addColorStop(1, '#f5ede0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Decorative border
  ctx.strokeStyle = '#e8e0d6';
  ctx.lineWidth = 1;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  // Header — brand
  ctx.fillStyle = '#c97560';
  ctx.font = '500 22px ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('MANGARA · REPOSTERÍA', 96, 132);

  // small line
  ctx.strokeStyle = '#c97560';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(96, 150); ctx.lineTo(160, 150); ctx.stroke();

  // Title
  ctx.fillStyle = '#3a2a26';
  ctx.font = '300 italic 64px Fraunces, Georgia, serif';
  ctx.fillText('Mi torta', 96, 230);
  ctx.font = '300 64px Fraunces, Georgia, serif';
  ctx.fillText('personalizada.', 96, 300);

  // Render preview SVG → image
  const svgString = renderCakeSvgString(state);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = await loadImage(url);
  const ix = (W - 560) / 2;
  ctx.drawImage(img, ix, 360, 560, 560);
  URL.revokeObjectURL(url);

  // Reference image (if provided)
  if (hasRef) {
    try {
      const refImg = await loadImage(state.refImagePreview);
      // Draw label
      ctx.fillStyle = '#c97560';
      ctx.font = '500 13px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('IMAGEN DE REFERENCIA', 96, 960);
      // Draw image fitted in a box
      const maxRefW = W - 192, maxRefH = 280;
      const refAspect = refImg.width / refImg.height;
      let rw, rh;
      if (refAspect > maxRefW / maxRefH) {
        rw = maxRefW; rh = maxRefW / refAspect;
      } else {
        rh = maxRefH; rw = maxRefH * refAspect;
      }
      const rx = 96, ry = 976;
      // Rounded clip
      roundRect(ctx, rx, ry, rw, rh, 8);
      ctx.save(); ctx.clip();
      ctx.drawImage(refImg, rx, ry, rw, rh);
      ctx.restore();
      // Border
      ctx.strokeStyle = '#e8e0d6'; ctx.lineWidth = 1;
      roundRect(ctx, rx, ry, rw, rh, 8); ctx.stroke();
    } catch(e) { console.warn('Could not draw ref image', e); }
  }

  // Order summary card
  const cardY = hasRef ? 1300 : 960;
  const cardX = 96, cardW = W - 192, cardH = 280;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#e8e0d6';
  roundRect(ctx, cardX, cardY, cardW, cardH, 4);
  ctx.fill(); ctx.stroke();

  const fields = [
    ['Pisos', state.tierData.label],
    ['Tipo', `${state.heightData.label} · ${state.heightData.desc}`],
    ['Tamaño', `${state.sizeData.label} · ${state.sizeData.servings}`],
    ['Forma', SHAPES.find(s => s.id === state.shape).label],
    ['Cobertura', state.coveringLabel],
    ['Bizcocho', state.sponge],
    ['Relleno', state.filling],
    ['Color', state.color.label],
    ['Estilo', state.decoLabel],
  ];
  if (state.topper) fields.push(['Topper', `"${state.topper}"`]);
  if (state.date) fields.push(['Entrega', formatDate(state.date)]);

  const colW = cardW / 2;
  fields.forEach((f, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const fx = cardX + 32 + col * colW;
    const fy = cardY + 50 + row * 44;
    ctx.fillStyle = '#7a6f6a';
    ctx.font = '500 11px ui-monospace, monospace';
    ctx.fillText(f[0].toUpperCase(), fx, fy);
    ctx.fillStyle = '#3a2a26';
    ctx.font = '400 16px Inter, system-ui, sans-serif';
    ctx.fillText(f[1], fx, fy + 22);
  });

  // Notes section
  if (hasNotes) {
    const notesY = cardY + cardH + 28;
    ctx.fillStyle = '#c97560';
    ctx.font = '500 13px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('NOTAS ADICIONALES', 96, notesY);
    // Word-wrap notes text
    ctx.fillStyle = '#3a2a26';
    ctx.font = '400 16px Inter, system-ui, sans-serif';
    const noteLines = wrapText(ctx, state.notes, W - 192);
    noteLines.forEach((line, i) => {
      ctx.fillText(line, 96, notesY + 26 + i * 24);
    });
  }

  // Footer
  ctx.fillStyle = '#7a6f6a';
  ctx.font = '500 11px ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('MANGARA REPOSTERÍA · WWW.MANGARA.CO · WHATSAPP +57 319 7236482', W / 2, H - 60);

  return c.toDataURL('image/png');
}

function loadImage(src){
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}

function roundRect(ctx, x, y, w, h, r){
  ctx.beginPath();
  ctx.moveTo(x+r, y);
  ctx.arcTo(x+w, y,   x+w, y+h, r);
  ctx.arcTo(x+w, y+h, x,   y+h, r);
  ctx.arcTo(x,   y+h, x,   y,   r);
  ctx.arcTo(x,   y,   x+w, y,   r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth){
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words){
    const test = current ? current + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && current){
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// Render cake SVG as plain string so canvas can draw it
function renderCakeSvgString({tiers, cakeHeight, shape, color, covering, deco, topper}){
  // Recreate similar visual but without React. Use a pragmatic minimal version.
  const isBaja = cakeHeight === 'baja';
  const baseW = isBaja ? 250 : 190;
  const tierH = isBaja ? 55 : 90;
  const widths = tiers === 1 ? [baseW]
              : [baseW, baseW * 0.66];
  const cornerR = shape === 'square' ? 4 : 14;
  let yCursor = 320;
  const ts = [];
  for (let i = 0; i < tiers; i++){
    const w = widths[i], x = (400 - w)/2, y = yCursor - tierH;
    ts.push({x,y,w,h:tierH});
    yCursor = y;
  }
  const fillC = covering === 'naked' ? '#f5ede0' : color;
  const top = ts[ts.length-1];

  const tierSvg = ts.map(t => `
    <rect x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" rx="${cornerR}" ry="${cornerR}" fill="${fillC}" stroke="#3a2a26" stroke-width="0.8" stroke-opacity="0.25"/>
    <ellipse cx="${t.x + t.w/2}" cy="${t.y}" rx="${t.w/2}" ry="6" fill="${fillC}" stroke="#3a2a26" stroke-width="0.8" stroke-opacity="0.3"/>
    ${covering === 'naked' ? `
      <rect x="${t.x}" y="${t.y + t.h*0.4}" width="${t.w}" height="3" fill="#7a4e3f" opacity="0.18"/>
      <rect x="${t.x}" y="${t.y + t.h*0.7}" width="${t.w}" height="2" fill="#e89882" opacity="0.4"/>
    ` : ''}
    ${deco === 'gilded' ? `<ellipse cx="${t.x + t.w/2}" cy="${t.y}" rx="${t.w/2}" ry="6" fill="#d4a574" opacity="0.85"/>` : ''}
  `).join('');

  // flowers on top
  const flowers = (deco === 'florals' && top) ? [0,0.25,0.5,0.75,1].map(p => {
    const fx = top.x + 8 + (top.w - 16)*p;
    const fy = top.y - 4 - Math.sin(p*Math.PI)*8;
    const r = 6;
    return `
      <g transform="translate(${fx} ${fy})">
        ${[0,1,2,3,4].map(i => `<ellipse cx="0" cy="${-r*0.5}" rx="${r*0.45}" ry="${r*0.65}" fill="#fdfaf6" stroke="#c97560" stroke-width="0.5" transform="rotate(${i*72})"/>`).join('')}
        <circle cx="0" cy="0" r="${r*0.28}" fill="#d4a574"/>
      </g>`;
  }).join('') : '';

  // topper
  let topperSvg = '';
  if (topper && top){
    const cx = top.x + top.w/2;
    const cy = top.y;
    const safe = topper.replace(/&/g,'&amp;').replace(/</g,'&lt;').slice(0,14);
    topperSvg = `
      <line x1="${cx}" y1="${cy-8}" x2="${cx}" y2="${cy-38}" stroke="#3a2a26" stroke-width="0.8" opacity="0.6"/>
      <rect x="${cx-38}" y="${cy-56}" width="76" height="22" rx="2" fill="#fdfaf6" stroke="#3a2a26" stroke-width="0.8" stroke-opacity="0.4"/>
      <text x="${cx}" y="${cy-41}" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="11" fill="#3a2a26" text-anchor="middle">${safe}</text>
    `;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="560" height="560">
  <ellipse cx="200" cy="332" rx="${widths[0]*0.6}" ry="6" fill="rgba(0,0,0,0.12)"/>
  ${tierSvg}
  ${flowers}
  ${topperSvg}
</svg>`;
}

// Export to global scope for other scripts
Object.assign(window, { Configurator });
