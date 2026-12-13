/* Totales generales (cada columna numérica del Excel es un dato): módulo independiente (fichero 99-TotalesGenerales...).
   Gráfico de áreas solapadas con contorno discontinuo. Los datos solo se guardan en memoria. */
const FncTotalesGenerales = (function () {
    const L = {
        es: { loc: 'es-ES', title: 'Estadística de totales', inc: 'Incidencias (INC)', prt: 'Partes diarios (PRT)', tot: 'Total', year: 'Por años', cmp: 'Por meses', day: 'Por días', from: '* {m} está incompleto (datos desde el {d}).', upto: '* {m} está incompleto (datos hasta el {d}).', hist: 'Serie histórica', metric: 'Dato:', years: 'Años:', close: 'Cerrar',
            acc: 'acumulado', choose: 'Elegir datos ({n}/{m})', all: 'Todos', none: 'Ninguno', search: 'Buscar…', selAcc: 'Seleccionados · acumulado', pick: 'Selecciona al menos un dato.', dFrom: 'Desde', dTo: 'Hasta', pAll: 'Todo', p30: 'Últimos 30 días', p12: 'Últimos 12 meses', pYear: 'Año {y}', emptyRange: 'No hay datos con los filtros elegidos.', dataLbl: 'Datos', reportBtn: 'Informe (.txt)', perLbl: 'Periodo:', ymd: 'Años · meses · días', daysLbl: 'Días del mes:', daysSel: 'Solo los días {a} a {b} de cada mes.', daysNote: 'Los días se suman en los meses seleccionados.', dayN: 'Día {d}', perExact: 'Fechas exactas', monthsLbl: 'Meses:', sumNote: 'En las vistas por meses y días se suman los datos seleccionados.', cTot: 'Total registros', cYtd: '{y} frente a {p} (hasta el {d})',
            missing: 'Días sin registro: {l}.', nodate: '{n} fila(s) sin fecha ignorada(s) ({v} registros).', cover: 'Cobertura: {l}.', empty: 'El fichero no tiene datos válidos (columna FECHA y al menos una columna numérica).' },
        eu: { loc: 'eu-ES', title: 'Guztizkoen estatistika', inc: 'Gertaerak (INC)', prt: 'Eguneroko parteak (PRT)', tot: 'Guztira', year: 'Urteka', cmp: 'Hilabeteka', day: 'Egunka', from: '* {m} osatu gabe dago ({d} geroztiko datuak).', upto: '* {m} osatu gabe dago ({d} arteko datuak).', hist: 'Serie historikoa', metric: 'Datua:', years: 'Urteak:', close: 'Itxi',
            acc: 'guztira', choose: 'Datuak aukeratu ({n}/{m})', all: 'Guztiak', none: 'Bat ere ez', search: 'Bilatu…', selAcc: 'Hautatutakoak · guztira', pick: 'Hautatu gutxienez datu bat.', dFrom: 'Noiztik', dTo: 'Noiz arte', pAll: 'Dena', p30: 'Azken 30 egunak', p12: 'Azken 12 hilabeteak', pYear: '{y}. urtea', emptyRange: 'Ez dago daturik aukeratutako iragazkiekin.', dataLbl: 'Datuak', reportBtn: 'Txostena (.txt)', perLbl: 'Aldia:', ymd: 'Urteak · hilabeteak · egunak', daysLbl: 'Hilabeteko egunak:', daysSel: 'Hilabete bakoitzeko {a}-{b} egunak soilik.', daysNote: 'Egunak hautatutako hilabeteetan batzen dira.', dayN: '{d}. eguna', perExact: 'Data zehatzak', monthsLbl: 'Hilabeteak:', sumNote: 'Hilabeteka eta egunka ikuspegietan hautatutako datuak batzen dira.', cTot: 'Erregistroak guztira', cYtd: '{y} vs {p} ({d} arte)',
            missing: 'Erregistrorik gabeko egunak: {l}.', nodate: 'Datarik gabeko {n} errenkada baztertu da ({v} erregistro).', cover: 'Estaldura: {l}.', empty: 'Fitxategiak ez du datu baliozkorik (FECHA zutabea eta gutxienez zutabe numeriko bat).' },
        ca: { loc: 'ca-ES', title: 'Estadística de totals', inc: 'Incidències (INC)', prt: 'Parts diaris (PRT)', tot: 'Total', year: 'Per anys', cmp: 'Per mesos', day: 'Per dies', from: '* {m} és incomplet (dades des del {d}).', upto: '* {m} és incomplet (dades fins al {d}).', hist: 'Sèrie històrica', metric: 'Dada:', years: 'Anys:', close: 'Tancar',
            acc: 'acumulat', choose: 'Triar dades ({n}/{m})', all: 'Tots', none: 'Cap', search: 'Cerca…', selAcc: 'Seleccionats · acumulat', pick: 'Selecciona almenys una dada.', dFrom: 'Des de', dTo: 'Fins a', pAll: 'Tot', p30: 'Darrers 30 dies', p12: 'Darrers 12 mesos', pYear: 'Any {y}', emptyRange: 'No hi ha dades amb els filtres triats.', dataLbl: 'Dades', reportBtn: 'Informe (.txt)', perLbl: 'Període:', ymd: 'Anys · mesos · dies', daysLbl: 'Dies del mes:', daysSel: 'Només els dies {a} a {b} de cada mes.', daysNote: 'Els dies se sumen als mesos seleccionats.', dayN: 'Dia {d}', perExact: 'Dates exactes', monthsLbl: 'Mesos:', sumNote: 'A les vistes per mesos i dies se sumen les dades seleccionades.', cTot: 'Total registres', cYtd: '{y} davant de {p} (fins al {d})',
            missing: 'Dies sense registre: {l}.', nodate: '{n} fila(es) sense data ignorada(es) ({v} registres).', cover: 'Cobertura: {l}.', empty: 'El fitxer no té dades vàlides (columna FECHA i almenys una columna numèrica).' },
        gl: { loc: 'gl-ES', title: 'Estatística de totais', inc: 'Incidencias (INC)', prt: 'Partes diarios (PRT)', tot: 'Total', year: 'Por anos', cmp: 'Por meses', day: 'Por días', from: '* {m} está incompleto (datos desde o {d}).', upto: '* {m} está incompleto (datos ata o {d}).', hist: 'Serie histórica', metric: 'Dato:', years: 'Anos:', close: 'Pechar',
            acc: 'acumulado', choose: 'Elixir datos ({n}/{m})', all: 'Todos', none: 'Ningún', search: 'Buscar…', selAcc: 'Seleccionados · acumulado', pick: 'Selecciona polo menos un dato.', dFrom: 'Desde', dTo: 'Ata', pAll: 'Todo', p30: 'Últimos 30 días', p12: 'Últimos 12 meses', pYear: 'Ano {y}', emptyRange: 'Non hai datos cos filtros elixidos.', dataLbl: 'Datos', reportBtn: 'Informe (.txt)', perLbl: 'Período:', ymd: 'Anos · meses · días', daysLbl: 'Días do mes:', daysSel: 'Só os días {a} a {b} de cada mes.', daysNote: 'Os días súmanse nos meses seleccionados.', dayN: 'Día {d}', perExact: 'Datas exactas', monthsLbl: 'Meses:', sumNote: 'Nas vistas por meses e días súmanse os datos seleccionados.', cTot: 'Total rexistros', cYtd: '{y} fronte a {p} (ata o {d})',
            missing: 'Días sen rexistro: {l}.', nodate: '{n} fila(s) sen data ignorada(s) ({v} rexistros).', cover: 'Cobertura: {l}.', empty: 'O ficheiro non ten datos válidos (columna FECHA e polo menos unha columna numérica).' }
    };
    const PAL = ['#5470ff', '#ff6b6b', '#ffc933', '#2ee62e', '#a66bff', '#ff9f43', '#17c3b2', '#8d99ae'];
    const g = () => L[typeof currentLang !== 'undefined' && L[currentLang] ? currentLang : 'es'];
    const f = (tpl, o) => tpl.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
    const norm = s => String(s).normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase();
    const pick = (r, name) => { const k = Object.keys(r).find(c => norm(c) === name); return k ? r[k] : ''; };

    const colorOf = c => { const i = D.cols.indexOf(c); return i < PAL.length ? PAL[i] : `hsl(${(i * 47) % 360} 62% 48%)`; };
    const labelOf = k => {
        const t = g(), n = norm(k);
        if (n === 'TOTALINCIDENCIA') return t.inc;
        if (n === 'TOTALPARTESDIARIOS') return t.prt;
        const s = String(k).replace(/^total[\s_-]*/i, '').replace(/_/g, ' ').trim() || String(k);
        return s === s.toUpperCase() ? s.charAt(0) + s.slice(1).toLowerCase() : s;
    };
    let B = null;                                  // fichero leído (todas las filas)
    let D = null;                                  // datos del rango elegido
    let X = { availY: [], ys: new Set() };          // años con datos y años efectivamente seleccionados
    // Filtros comunes a TODAS las vistas: años, meses y días del mes (o bien fechas exactas)
    let st = { dd: null, mode: 'year', sel: new Set(), ys: null, ms: new Set(), fd: 1, td: 31, pm: 'chips', side: true, q: '', from: null, to: null };
    const pad = n => String(n).padStart(2, '0');
    const iso = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
    const fromIso = v => { if (!v) return null; const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
    let cur = null;                                // gráfico en pantalla (para el popup)

    function toDate(v) {
        if (v instanceof Date) return v;
        if (typeof v === 'number') return new Date(Math.round((v - 25569) * 864e5) + new Date().getTimezoneOffset() * 6e4);
        const m = String(v || '').match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
        return m ? new Date(+m[3], m[2] - 1, +m[1]) : null;
    }
    const dim = (y, m) => new Date(y, m + 1, 0).getDate();
    const fmtDate = d => d.toLocaleDateString(g().loc);

    // Detecta automáticamente la columna de fecha y todas las columnas numéricas (se pueden añadir o quitar en el Excel)
    function prep(data) {
        const keys = []; data.forEach(r => Object.keys(r).forEach(k => { if (!keys.includes(k)) keys.push(k); }));
        const isNum = v => typeof v === 'number' || (typeof v === 'string' && v.trim() !== '' && isFinite(+v.replace(',', '.')));
        const num = v => isNum(v) ? +String(v).replace(',', '.') : 0;
        const dk = keys.find(k => norm(k) === 'FECHA') || keys.find(k => /FECHA|DATE/.test(norm(k)));
        if (!dk) return null;
        const cols = keys.filter(k => { if (k === dk) return false; const vs = data.map(r => r[k]).filter(v => v !== '' && v != null); return vs.length && vs.filter(isNum).length / vs.length >= 0.8; });
        if (!cols.length) return null;
        const rows = []; let nod = 0, nodv = 0;
        data.forEach(r => {
            const v = {}; cols.forEach(c => v[c] = num(r[c]));
            const d = toDate(r[dk]), tot = cols.reduce((x, c) => x + v[c], 0);
            if (!d || isNaN(d)) { if (tot) { nod++; nodv += tot; } return; }
            rows.push({ t: d.getTime(), y: d.getFullYear(), m: d.getMonth(), d: d.getDate(), v });
        });
        if (!rows.length) return null;
        rows.sort((a, b) => a.t - b.t);
        const cover = {}, allYears = [...new Set(rows.map(r => r.y))];
        cols.forEach(c => { const ys = allYears.filter(y => rows.some(r => r.y === y && r.v[c] > 0)); cover[c] = ys.length ? (ys[0] === ys[ys.length - 1] ? ys[0] : `${ys[0]}–${ys[ys.length - 1]}`) : '—'; });
        return { cols, rows, nod, nodv, cover, fullRange: `${allYears[0]}–${allYears[allYears.length - 1]}` };
    }
    // Datos del rango elegido (from/to = sellos de tiempo o null = sin límite)
    // pred = filtro de filas; o.flags = avisos de periodos incompletos; o.custom = hay filtro de periodo o de meses
    function index(Bs, pred, o) {
        const rows = Bs.rows.filter(pred);
        if (!rows.length) return null;
        const cols = Bs.cols, custom = o.custom;
        const M = {}, Y = {}, YD = {}, byDay = {}, add = (o, v) => { cols.forEach(c => o[c] = (o[c] || 0) + v[c]); };
        rows.forEach(r => { const k = r.y * 12 + r.m; add(M[k] = M[k] || {}, r.v); add(Y[r.y] = Y[r.y] || {}, r.v); add(YD[r.y * 100 + r.d] = YD[r.y * 100 + r.d] || {}, r.v); byDay[r.y * 10000 + (r.m + 1) * 100 + r.d] = r; });
        const first = rows[0], last = rows[rows.length - 1];
        const years = []; for (let y = first.y; y <= last.y; y++) years.push(y);
        const missing = !o.flags ? [] : years.map(y => {
            const a = new Date(Math.max(new Date(y, 0, 1), first.t)), b = new Date(Math.min(new Date(y, 11, 31), last.t));
            const miss = Math.round((b - a) / 864e5) + 1 - rows.filter(r => r.y === y).length;
            return miss > 0 && rows.some(r => r.y === y) ? `${y} (${miss})` : '';
        }).filter(Boolean);
        const totals = {};
        cols.forEach(c => { totals[c] = rows.reduce((x, r) => x + r.v[c], 0); });
        const fl = o.flags;
        return { ...Bs, rows, M, Y, YD, byDay, years, first, last, missing, totals, custom,
            partialKey: fl && last.d < dim(last.y, last.m) ? last.y * 12 + last.m : -1, firstKey: fl && first.d > 1 ? first.y * 12 + first.m : -1,
            partialYear: fl && (last.m < 11 || last.d < 31), firstPartial: fl && (first.m > 0 || first.d > 1) };
    }
    const val = (o, keys) => o == null ? null : keys.reduce((x, c) => x + (o[c] || 0), 0);   // suma de las columnas indicadas
    const month = (y, m, metric) => val(D.M[y * 12 + m], metric);
    const ytd = (y, metric) => D.rows.filter(r => r.y === y && (r.m < D.last.m || (r.m === D.last.m && r.d <= D.last.d))).reduce((x, r) => x + val(r.v, metric), 0);

    function chart(series, labels, W) {
        const H = W < 600 ? 300 : 380, Lm = 44, Rm = 28, Tm = 14, Bm = 28, iw = W - Lm - Rm, ih = H - Tm - Bm, n = labels.length;
        const max = Math.max(1, ...series.flatMap(s => s.values).filter(v => v != null));
        const raw = Math.max(1, max / 5), p = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 5, 10].map(k => k * p).find(s => s >= raw), top = Math.ceil(max / step) * step;
        const x = i => Lm + (n > 1 ? i / (n - 1) * iw : iw / 2), y = v => Tm + ih - v / top * ih, base = Tm + ih;
        let grid = '';
        for (let v = 0; v <= top; v += step) grid += `<line class="gl" x1="${Lm}" x2="${W - Rm}" y1="${y(v)}" y2="${y(v)}"/><text x="${Lm - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
        const xl = labels.map((l, i) => l ? `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${esc(l)}</text>` : '').join('');
        const paths = series.map(s => {
            let line = '', area = '', markers = '', run = [];
            const flush = () => {
                if (run.length) {
                    const pts = run.map(([i, v]) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
                    line += `M${pts.join('L')}`;
                    area += `M${x(run[0][0]).toFixed(1)},${base}L${pts.join('L')}L${x(run[run.length - 1][0]).toFixed(1)},${base}Z`;
                    if (run.length === 1) {
                        const [i, v] = run[0];
                        markers += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3" fill="${s.color}"/>`;
                    }
                }
                run = [];
            };
            s.values.forEach((v, i) => v == null ? flush() : run.push([i, v])); flush();
            return `<path d="${area}" fill="${s.color}" fill-opacity=".32"/><path d="${line}" fill="none" stroke="${s.color}" stroke-width="1.6" stroke-dasharray="5 3"/>${markers}`;
        }).join('');
        cur = { series, tips: labels.tips, W, Lm, iw, n };
        return `<svg viewBox="0 0 ${W} ${H}" class="prt-svg">${grid}${xl}${paths}<line class="prt-guide" y1="${Tm}" y2="${base}" style="display:none"/></svg>`;
    }

    const listHtml = t => D.cols.filter(c => labelOf(c).toLowerCase().includes(st.q.toLowerCase())).map(c =>
        `<label class="prt-item"><input type="checkbox" data-col="${esc(c)}"${st.sel.has(c) ? ' checked' : ''}><i style="background:${colorOf(c)}"></i><span>${esc(labelOf(c))}</span><small>${D.totals[c].toLocaleString(t.loc)}</small></label>`).join('');
    const tags = (sel, t) => `<div class="prt-row"><b>${t.metric}</b>${sel.slice(0, 8).map(c => `<span class="prt-tag" style="border-color:${colorOf(c)}">${esc(labelOf(c))} <button data-rm="${esc(c)}">×</button></span>`).join('')}${sel.length > 8 ? `<span>+${sel.length - 8}</span>` : ''}</div>`;
    // Menú lateral izquierdo (se pliega en horizontal): búsqueda + lista de datos con casillas
    const sideHtml = (sel, t) => `<div class="prt-sh"><b>${esc(t.dataLbl)} <small>(${sel.length}/${D.cols.length})</small></b><button class="org-btn" data-side title="«">«</button></div>
        <input class="prt-q" type="search" placeholder="${esc(t.search)}" value="${esc(st.q)}">
        <div class="prt-row"><button class="org-btn" data-all>${esc(t.all)}</button><button class="org-btn" data-none>${esc(t.none)}</button></div>
        <div class="prt-list">${listHtml(t)}</div>`;
    // Filtros lógicos y comunes a las cuatro vistas. "Fechas exactas" oculta los de años, meses y días.
    const filtersHtml = (t, avail, yShown, colored, short) => {
        const lo = iso(B.rows[0].t), hi = iso(B.rows[B.rows.length - 1].t), months = [...Array(12).keys()];
        let h = `<div class="prt-row"><b>${esc(t.perLbl)}</b>${[['chips', t.ymd], ['exact', t.perExact]].map(([k, l]) => `<button class="org-btn prt-mode${st.pm === k ? ' on' : ''}" data-pm="${k}">${esc(l)}</button>`).join('')}</div>`;
        if (st.pm === 'exact') return h + `<div class="prt-row prt-range"><b>${esc(t.dFrom)}</b><input type="date" data-range="from" value="${st.from != null ? iso(st.from) : ''}" min="${lo}" max="${hi}">
            <b>${esc(t.dTo)}</b><input type="date" data-range="to" value="${st.to != null ? iso(st.to) : ''}" min="${lo}" max="${hi}">
            <button class="org-btn" data-preset="30">${esc(t.p30)}</button><button class="org-btn" data-preset="12m">${esc(t.p12)}</button><button class="org-btn" data-preset="year">${esc(f(t.pYear, { y: new Date(B.rows[B.rows.length - 1].t).getFullYear() }))}</button></div>`;
        const long = m => new Date(2000, m, 1).toLocaleDateString(t.loc, { month: 'long' });
        const dd = (id, label, items, all, attr) => `<div class="prt-dd"><button class="org-btn${st.dd === id ? ' on' : ''}" data-dd="${id}">${esc(label)} ${st.dd === id ? '▴' : '▾'}</button>${st.dd === id ? `<div class="prt-ddp"><label class="prt-item prt-all"><input type="checkbox" ${attr}${all ? ' checked' : ''}><span>${esc(all ? t.none : t.all)}</span></label><div class="prt-ddl">${items}</div></div>` : ''}</div>`;
        const yItems = avail.map(y => { const i = yShown.indexOf(y); return `<label class="prt-item"><input type="checkbox" data-year="${y}"${i >= 0 ? ' checked' : ''}><i${colored && i >= 0 ? ` style="background:${PAL[i % PAL.length]}"` : ' class="blank"'}></i><span>${y}</span></label>`; }).join('');
        const mItems = months.map(m => `<label class="prt-item"><input type="checkbox" data-mon="${m}"${st.ms.has(m) ? ' checked' : ''}><i class="blank"></i><span>${esc(long(m))}</span></label>`).join('');
        return h + `<div class="prt-row prt-filt">${dd('years', `${t.years.replace(':', '')} (${yShown.length}/${avail.length})`, yItems, avail.length > 0 && yShown.length === avail.length, 'data-allyears')}
            ${dd('months', `${t.monthsLbl.replace(':', '')} (${st.ms.size}/12)`, mItems, st.ms.size === 12, 'data-allmon')}
            <span class="prt-range"><b>${esc(t.daysLbl)}</b> <b>${esc(t.dFrom)}</b><input type="number" min="1" max="31" data-day="fd" value="${st.fd}"> <b>${esc(t.dTo)}</b><input type="number" min="1" max="31" data-day="td" value="${st.td}"></span></div>`;
    };
    function build(W) {
        const t = g(), sel = D.cols.filter(c => st.sel.has(c)), mtr = sel;
        const short = m => new Date(2000, m, 1).toLocaleDateString(t.loc, { month: 'short' }).replace('.', '');
        let series, labels, legend, hidden = [];
        const months = [...Array(12).keys()], mLong = m => new Date(2000, m, 1).toLocaleDateString(t.loc, { month: 'long' });
        const avail = X.availY, exactMode = st.pm === 'exact', colored = st.mode === 'cmp' || st.mode === 'day';
        // años que se dibujan como series: los marcados (o, con fechas exactas, los que tienen datos en el rango)
        const yShown = exactMode ? D.years.filter(y => D.Y[y]) : avail.filter(y => X.ys.has(y));
        if (st.mode === 'year') {
            const incomplete = y => (y === D.first.y && D.firstPartial) || (y === D.last.y && D.partialYear), mark = y => incomplete(y) ? `${y}*` : String(y);
            if (D.firstPartial) hidden.push(f(t.from, { m: D.first.y, d: fmtDate(new Date(D.first.t)) }));
            if (D.partialYear) hidden.push(f(t.upto, { m: D.last.y, d: fmtDate(new Date(D.last.t)) }));
            const line = c => ({ name: labelOf(c), color: colorOf(c), values: D.years.map(y => val(D.Y[y], [c])) });
            series = [...(sel.length > 1 ? [{ name: t.tot, color: '#8d99ae', values: D.years.map(y => val(D.Y[y], sel)) }] : []), ...sel.map(line)];
            const every = Math.ceil(D.years.length / Math.max(4, Math.floor(W / 45)));
            labels = D.years.map((y, i) => i % every === 0 ? mark(y) : '');
            labels.tips = D.years.map(mark);
        } else if (st.mode === 'day') {
            const d0 = exactMode ? 1 : st.fd, d1 = exactMode ? 31 : st.td, days = []; for (let d = d0; d <= d1; d++) days.push(d);
            series = yShown.map((y, i) => ({ name: y, color: PAL[i % PAL.length], values: days.map(d => val(D.YD[y * 100 + d], mtr)) }));
            labels = days.map(d => W >= 900 || days.length <= 16 || d === d0 || d % 5 === 0 ? String(d) : '');
            labels.tips = days.map(d => f(t.dayN, { d }));
        } else if (st.mode === 'cmp') {
            series = yShown.map((y, i) => ({ name: y, color: PAL[i % PAL.length], values: months.map(m => month(y, m, mtr)), part: new Set(months.filter(m => y * 12 + m === D.partialKey || y * 12 + m === D.firstKey)) }));
            labels = months.map(m => W < 500 ? short(m)[0].toUpperCase() : short(m));
            labels.tips = months.map(mLong);
            if (D.partialKey >= 0) hidden.push(f(t.upto, { m: `${mLong(D.last.m)} ${D.last.y}`, d: fmtDate(new Date(D.last.t)) }));
            if (D.firstKey >= 0) hidden.push(f(t.from, { m: `${mLong(D.first.m)} ${D.first.y}`, d: fmtDate(new Date(D.first.t)) }));
        } else {
            const pts = []; D.years.forEach(y => { for (let m = 0; m < 12; m++) if (y * 12 + m >= D.first.y * 12 + D.first.m && y * 12 + m <= D.last.y * 12 + D.last.m) pts.push([y, m]); });
            series = sel.map(c => ({ name: labelOf(c), color: colorOf(c), values: pts.map(([y, m]) => month(y, m, [c])), part: new Set(pts.map(([y, m], i) => y * 12 + m === D.partialKey || y * 12 + m === D.firstKey ? i : -1).filter(i => i >= 0)) }));
            const every = Math.ceil(D.years.length / Math.max(4, Math.floor(W / 55)));
            labels = pts.map(([y, m]) => m === 0 && (y - D.years[0]) % every === 0 ? String(y) : '');
            labels.tips = pts.map(([y, m]) => `${mLong(m)} ${y}`);
            if (D.partialKey >= 0) hidden.push(f(t.upto, { m: `${mLong(D.last.m)} ${D.last.y}`, d: fmtDate(new Date(D.last.t)) }));
            if (D.firstKey >= 0) hidden.push(f(t.from, { m: `${mLong(D.first.m)} ${D.first.y}`, d: fmtDate(new Date(D.first.t)) }));
        }
        legend = `<div class="prt-row">${series.map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</div>`;
        const last = D.last, ly = last.y, ldate = new Date(last.t);
        const cur_ = ytd(ly, mtr), prev = ytd(ly - 1, mtr), dd = ldate.toLocaleDateString(t.loc, { day: 'numeric', month: 'long' });
        const delta = prev && !D.custom && !D.empty ? Math.round((cur_ / prev - 1) * 1000) / 10 : null;   // con rango personalizado la comparación no sería homogénea
        const card = (v, l) => `<div class="org-card"><b>${v}</b><span>${esc(l)}</span></div>`;
        const notes = [];
        notes.push(...hidden);
        if (!exactMode && (st.fd > 1 || st.td < 31)) notes.push(f(t.daysSel, { a: st.fd, b: st.td }));
        if (!exactMode && st.mode === 'day' && st.ms.size > 1) notes.push(t.daysNote);
        if (sel.length > 1 && (st.mode === 'cmp' || st.mode === 'day')) notes.push(t.sumNote);
        if (D.missing.length) notes.push(f(t.missing, { l: D.missing.join(', ') }));
        if (D.nod) notes.push(f(t.nodate, { n: D.nod, v: D.nodv }));
        const partialCols = D.cols.filter(c => D.cover[c] !== D.fullRange);   // solo las columnas que no cubren todo el periodo
        if (partialCols.length) notes.push(f(t.cover, { l: partialCols.map(c => `${labelOf(c)} ${D.cover[c]}`).join(' · ') }));
        const main = `<div class="org-head"><div class="prt-row"><button class="org-btn prt-toggle" data-side>☰ ${esc(t.dataLbl)} (${sel.length}/${D.cols.length})</button><h2>${esc(t.title)}</h2></div><div><button class="org-btn" data-report${D.empty ? ' disabled' : ''}>${esc(t.reportBtn)}</button> <button class="org-btn" data-x>${esc(t.close)}</button></div></div>
            <small>${fmtDate(new Date(D.first.t))} – ${fmtDate(ldate)}</small>
            <div class="org-cards">${D.empty ? '' : `${sel.length <= 4 ? sel.map(c => card(D.totals[c].toLocaleString(t.loc), `${labelOf(c)} · ${t.acc}`)).join('') : ''}${sel.length > 1 ? card(sel.reduce((x, c) => x + D.totals[c], 0).toLocaleString(t.loc), t.selAcc) : ''}${delta == null ? '' : card(`${delta > 0 ? '+' : ''}${delta.toLocaleString(t.loc)} %`, f(t.cYtd, { y: ly, p: ly - 1, d: dd }))}`}</div>
            <div class="prt-row">${['year', 'cmp', 'day', 'hist'].map(k => `<button class="org-btn prt-mode${st.mode === k ? ' on' : ''}" data-mode="${k}">${esc(t[k])}</button>`).join('')}</div>
            ${tags(sel, t)}${filtersHtml(t, avail, yShown, colored, short)}${D.empty ? `<p>${esc(t.emptyRange)}</p>` : sel.length ? `<div class="org-box">${legend}${chart(series, labels, W)}</div>` : `<p>${esc(t.pick)}</p>`}
            <small>${notes.map(esc).join('<br>')}</small>`;
        return `<div class="prt-wrap${st.side ? '' : ' closed'}"><aside class="prt-side">${sideHtml(sel, t)}</aside><div class="prt-main">${main}</div></div><div class="prt-tip"></div>`;
    }

    // Estadísticas agregadas de lo que se está viendo (años, meses, días y datos elegidos) para el informe en texto
    function informe(host) {
        const t = g(), sel = D.cols.filter(c => st.sel.has(c));
        if (D.empty || !sel.length) return;
        const rv = r => val(r.v, sel), total = D.rows.reduce((x, r) => x + rv(r), 0), exact = st.pm === 'exact';
        const inc = y => (y === D.first.y && D.firstPartial) || (y === D.last.y && D.partialYear);
        const byYear = D.years.filter(y => D.Y[y]).map(y => ({ y, total: val(D.Y[y], sel), inc: inc(y) }));
        const mm = Array(12).fill(0), has = Array(12).fill(false), wk = Array(7).fill(0);
        D.rows.forEach(r => { mm[r.m] += rv(r); has[r.m] = true; wk[(new Date(r.t).getDay() + 6) % 7] += rv(r); });
        const best = D.rows.reduce((a, r) => rv(r) > rv(a) ? r : a, D.rows[0]);
        const complete = byYear.filter(y => !y.inc);
        const cols = sel.map(c => {
            const ys = complete.map(y => ({ y: y.y, v: val(D.Y[y.y], [c]) })), top = ys.reduce((a, b) => b.v > a.v ? b : a, { y: 0, v: -1 });
            const chg = ys.length > 1 && ys[0].v > 0 ? { a: ys[0].y, b: ys[ys.length - 1].y, p: (ys[ys.length - 1].v / ys[0].v - 1) * 100 } : null;
            return { name: labelOf(c), total: D.totals[c], best: top.v > 0 ? top : null, change: chg };
        }).sort((a, b) => b.total - a.total);
        FncTotalesInforme.abrir({
            title: t.title, fecha: Date.now(), from: D.first.t, to: D.last.t, total, cols,
            exact: exact ? [st.from != null ? st.from : B.rows[0].t, st.to != null ? st.to : B.rows[B.rows.length - 1].t] : null,
            yearsAll: X.availY.every(y => X.ys.has(y)), years: X.availY.filter(y => X.ys.has(y)), monthsAll: st.ms.size === 12, months: [...st.ms].sort((a, b) => a - b), d0: st.fd, d1: st.td,
            days: { n: D.rows.length, avg: D.rows.length ? total / D.rows.length : 0, max: { t: best.t, v: rv(best) } },
            byYear, byMonth: mm.map((v, m) => ({ m, total: v })).filter(x => has[x.m]), byWeekday: wk,
            incomplete: byYear.filter(y => y.inc).map(y => y.y), missing: D.missing, nod: D.nod, nodv: D.nodv
        }, host);
    }
    // Redibujado diferido: al pasar de un campo a otro el foco ya está en el nuevo cuando se redibuja, y se conserva
    let tmr = null;
    const later = ms => { clearTimeout(tmr); tmr = setTimeout(render, ms); };
    function render() {
        clearTimeout(tmr);
        const v = document.getElementById('prt-view');
        if (!v) return;
        const selCols = B.cols.filter(c => st.sel.has(c));
        const availY = [...new Set(B.rows.filter(r => selCols.some(c => r.v[c] > 0)).map(r => r.y))].sort((a, b) => a - b);
        // años efectivos: los que marcó el usuario; si no ha marcado ninguno, todos (o los 4 últimos al comparar muchos años)
        const mine = st.ys ? new Set([...st.ys].filter(y => availY.includes(y))) : null;
        const ysEff = mine && (mine.size || st.ys.size === 0) ? mine : new Set((st.mode === 'cmp' || st.mode === 'day') && availY.length > 6 ? availY.slice(-4) : availY);
        X = { availY, ys: ysEff };
        const exact = st.pm === 'exact', allM = st.ms.size === 12, fullDays = st.fd === 1 && st.td === 31;
        D = index(B, r => exact ? (st.from == null || r.t >= st.from) && (st.to == null || r.t <= st.to) : ysEff.has(r.y) && st.ms.has(r.m) && r.d >= st.fd && r.d <= st.td,
            { flags: exact || (allM && fullDays), custom: exact ? (st.from != null || st.to != null) : !(allM && fullDays) });
        if (!D) { D = index(B, () => true, { flags: false, custom: true }); D.empty = true; }
        if (!D.empty && !exact) {
            // Avisos de periodo incompleto que respetan los filtros: un año/mes es incompleto si el fichero termina (o empieza) dentro de lo que se ha pedido
            const bf = B.rows[0], bl = B.rows[B.rows.length - 1], mx = Math.max(...st.ms), mn = Math.min(...st.ms), key = (m, d) => m * 100 + d;
            D.partialYear = st.ms.size > 0 && D.last.y === bl.y && key(bl.m, bl.d) < key(mx, Math.min(st.td, dim(bl.y, mx)));
            D.firstPartial = st.ms.size > 0 && D.first.y === bf.y && key(bf.m, bf.d) > key(mn, st.fd);
            D.partialKey = st.ms.has(bl.m) && D.last.y === bl.y && bl.d < Math.min(st.td, dim(bl.y, bl.m)) ? bl.y * 12 + bl.m : -1;
            D.firstKey = st.ms.has(bf.m) && D.first.y === bf.y && bf.d > st.fd ? bf.y * 12 + bf.m : -1;
        }
        const keepD = v.querySelector('.prt-ddl')?.scrollTop || 0, keepL = v.querySelector('.prt-list')?.scrollTop || 0, keepM = v.querySelector('.prt-main')?.scrollTop || 0;
        // conservar el campo activo (día, fecha o búsqueda) al redibujar, para no perder lo que se está escribiendo
        const ae = document.activeElement, focusSel = ae && v.contains(ae) ? (ae.dataset.day ? `[data-day="${ae.dataset.day}"]` : ae.dataset.range ? `[data-range="${ae.dataset.range}"]` : ae.classList.contains('prt-q') ? '.prt-q' : null) : null;
        v.innerHTML = build(Math.max(320, Math.min(1300, v.clientWidth - (st.side && v.clientWidth >= 900 ? 300 : 0) - 48)));
        const list = v.querySelector('.prt-list'); if (list) list.scrollTop = keepL;
        const ddl = v.querySelector('.prt-ddl');
        if (ddl) { ddl.scrollTop = keepD; if (!keepD) { const first = ddl.querySelector('input:checked'); if (first) ddl.scrollTop = first.closest('label').offsetTop - ddl.offsetTop; } }   // al abrir, muestra lo ya marcado
        const ia = v.querySelector('[data-allyears]'); if (ia) ia.indeterminate = X.ys.size > 0 && !ia.checked;
        const im = v.querySelector('[data-allmon]'); if (im) im.indeterminate = st.ms.size > 0 && !im.checked;
        if (focusSel) { const el = v.querySelector(focusSel); if (el) { el.focus(); try { el.setSelectionRange(el.value.length, el.value.length); } catch (_) { } } }
        const mn = v.querySelector('.prt-main'); if (mn) mn.scrollTop = keepM;
        const setRaw = (k, v) => { st[k] = Math.max(1, Math.min(31, +v || 1)); };                       // al teclear: sin corregir todavía
        const fixDays = k => { if (st.fd > st.td) { if (k === 'fd') st.td = st.fd; else st.fd = st.td; } };   // al terminar: Desde nunca mayor que Hasta
        const visible = () => D.cols.filter(c => labelOf(c).toLowerCase().includes(st.q.toLowerCase()));
        v.onclick = e => {
            const closing = st.dd && !e.target.closest('.prt-dd'); if (closing) st.dd = null;      // un clic fuera cierra el desplegable
            const b = e.target.closest('button'); if (!b) { if (closing) render(); return; }
            const d = b.dataset;
            if ('x' in d) return v.remove();
            if ('report' in d) return informe(v);
            if (d.mode) st.mode = d.mode;
            if ('side' in d) st.side = !st.side;
            if ('all' in d) visible().forEach(c => st.sel.add(c));
            if ('none' in d) visible().forEach(c => st.sel.delete(c));
            if (d.rm) st.sel.delete(d.rm);
            if (d.dd) st.dd = st.dd === d.dd ? null : d.dd;
            if (d.pm) { st.pm = d.pm; st.dd = null; }
            if (d.preset) {
                const lastT = B.rows[B.rows.length - 1].t, ld = new Date(lastT);
                if (d.preset === '30') { st.from = lastT - 29 * 864e5; st.to = null; }
                if (d.preset === '12m') { st.from = new Date(ld.getFullYear() - 1, ld.getMonth(), ld.getDate() + 1).getTime(); st.to = null; }
                if (d.preset === 'year') { st.from = new Date(ld.getFullYear(), 0, 1).getTime(); st.to = new Date(ld.getFullYear(), 11, 31).getTime(); }
            }
            render();
        };
        v.onchange = e => {
            const t = e.target;
            if (t.dataset.range) { const x = fromIso(t.value); if (t.dataset.range === 'from') st.from = x; else st.to = x; return later(120); }
            if (t.dataset.day) { setRaw(t.dataset.day, t.value); fixDays(t.dataset.day); return later(120); }
            if (t.dataset.year) { const y = +t.dataset.year; st.ys = new Set(X.ys); st.ys.has(y) ? st.ys.delete(y) : st.ys.add(y); return render(); }
            if ('allyears' in t.dataset) { st.ys = X.availY.every(y => X.ys.has(y)) ? new Set() : new Set(X.availY); return render(); }
            if (t.dataset.mon) { const m = +t.dataset.mon; st.ms.has(m) ? st.ms.delete(m) : st.ms.add(m); return render(); }
            if ('allmon' in t.dataset) { st.ms = st.ms.size === 12 ? new Set() : new Set([...Array(12).keys()]); return render(); }
            const c = t.dataset.col; if (c == null) return;
            st.sel.has(c) ? st.sel.delete(c) : st.sel.add(c); render();
        };
        v.oninput = e => {
            if (e.target.dataset.day) { setRaw(e.target.dataset.day, e.target.value); later(700); }   // redibuja al dejar de teclear, sin perder el foco
            if (!e.target.classList.contains('prt-q')) return; st.q = e.target.value; v.querySelector('.prt-list').innerHTML = listHtml(g()); };
        const svg = v.querySelector('.prt-svg');
        if (!svg) return;
        const tip = v.querySelector('.prt-tip'), guide = v.querySelector('.prt-guide');
        const hide = () => { tip.style.display = 'none'; guide.style.display = 'none'; };
        svg.onpointermove = svg.onpointerdown = e => {
            const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * (cur.W / r.width);
            const i = Math.max(0, Math.min(cur.n - 1, Math.round((px - cur.Lm) / cur.iw * (cur.n - 1))));
            const gx = cur.Lm + (cur.n > 1 ? i / (cur.n - 1) * cur.iw : cur.iw / 2);
            guide.setAttribute('x1', gx); guide.setAttribute('x2', gx); guide.style.display = '';
            tip.innerHTML = `<b>${esc(cur.tips[i])}</b>` + [...cur.series].sort((a, b) => (b.values[i] || 0) - (a.values[i] || 0)).slice(0, 12).map(s => `<div><i style="background:${s.color}"></i>${esc(s.name)}: <b>${s.values[i] == null ? '—' : s.values[i].toLocaleString(g().loc) + (s.part && s.part.has(i) ? '*' : '')}</b></div>`).join('');
            tip.innerHTML += cur.series.length > 12 ? `<div>+${cur.series.length - 12}</div>` : '';
            tip.style.display = 'block';
            tip.style.left = Math.max(8, Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8)) + 'px';
            tip.style.top = Math.max(8, Math.min(e.clientY - tip.offsetHeight / 2, innerHeight - tip.offsetHeight - 8)) + 'px';
        };
        svg.onpointerleave = hide;
    }

    const esArchivo = name => String(name || '').toUpperCase().includes('99-TOTALESGENERALES');
    // Lo llama el cargador general cuando el fichero se llama 99-TotalesGenerales...
    function cargar(data) {
        B = prep(data);
        if (!B) { if (typeof _showFileMessage === 'function') _showFileMessage(g().title, g().empty, 'warning'); return; }
        st = { dd: null, mode: 'year', sel: new Set(B.cols.slice(0, B.cols.length <= 4 ? B.cols.length : 3)), ys: null, ms: new Set([...Array(12).keys()]), fd: 1, td: 31, pm: 'chips', side: innerWidth >= 900, q: '', from: null, to: null };
        let v = document.getElementById('prt-view');
        if (!v) { v = document.createElement('div'); v.id = 'prt-view'; document.body.appendChild(v); window.addEventListener('resize', () => document.getElementById('prt-view') && render()); document.addEventListener('keydown', e => { if (e.key === 'Escape' && st.dd && document.getElementById('prt-view')) { st.dd = null; render(); } }); }
        render();
    }
    return { esArchivo, cargar, prep };
})();
