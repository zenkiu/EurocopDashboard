/* Organigrama policial: módulo independiente. Lee el Excel de personal (se puede recargar). */
const FncOrganigrama = (function () {
    const KEY = 'eurocop_organigrama_v3';
    const T = {
        es: ['Organigrama policial','Cargar / actualizar Excel','Cerrar','Carga el Excel de personal','Datos cargados el','Plantilla total','Interinos','Mandos','Agentes por mando','Oficial Jefe','Suboficial','Agentes Primeros','Agentes','Atestados','Otras situaciones','Plantilla por puesto','titulares','interinos','Antigüedad (años desde la fecha registrada)','Tramos de edad','Grupo / turno','En activo','No disponibles','Cobertura RPT','El Excel no tiene la columna de puesto (CBPUESTO)','La plantilla la forman {n} personas: {i} interinos ({p}%) y {m} mandos.','Añade la columna FECHA_NACIMIENTO al Excel','Grupos de trabajo (TALDE)','Mañana','Tarde','Noche','Libre','Permiso','Baja','Total','Efectivos por grupo','Otros grupos','Seguridad Ciudadana','Bajas','Imprimir horizontal','Imprimir vertical'],
        eu: ['Polizia-organigrama','Excela kargatu / eguneratu','Itxi','Kargatu langileen Excela','Datuak kargatuta:','Plantilla osoa','Bitartekoak','Aginteak','Agenteak aginte bakoitzeko','Ofizial burua','Subofiziala','Lehen agenteak','Agenteak','Atestatuak','Bestelako egoerak','Plantilla lanpostuka','titularrak','bitartekoak','Antzinatasuna (erregistratutako datatik igarotako urteak)','Adin-tarteak','Taldea / txanda','Jardunean','Ez daude erabilgarri','LPZren estaldura','Excelak ez du lanpostuaren zutaberik (CBPUESTO)','Plantillan {n} pertsona daude: {i} bitarteko (% {p}) eta {m} aginte.','Gehitu FECHA_NACIMIENTO zutabea Excelean','Lan-taldeak (TALDE)','Goiza','Arratsaldea','Gaua','Libre','Baimena','Baja','Guztira','Efektiboak taldeka','Beste talde batzuk','Herritarren segurtasuna','Baja-kopurua','Inprimatu horizontalean','Inprimatu bertikalean'],
        ca: ['Organigrama policial','Carregar / actualitzar Excel','Tancar','Carrega l’Excel de personal','Dades carregades el','Plantilla total','Interins','Comandaments','Agents per comandament','Oficial en cap','Sotsoficial','Agents primers','Agents','Atestats','Altres situacions','Plantilla per lloc','titulars','interins','Antiguitat (anys des de la data registrada)','Trams d’edat','Grup / torn','En actiu','No disponibles','Cobertura RLT','L’Excel no té la columna de lloc (CBPUESTO)','La plantilla la formen {n} persones: {i} interins ({p}%) i {m} comandaments.','Afegeix la columna FECHA_NACIMIENTO a l’Excel','Grups de treball (TALDE)','Matí','Tarda','Nit','Lliure','Permís','Baixa','Total','Efectius per grup','Altres grups','Seguretat Ciutadana','Baixes','Imprimir horitzontal','Imprimir vertical'],
        gl: ['Organigrama policial','Cargar / actualizar Excel','Pechar','Carga o Excel de persoal','Datos cargados o','Cadro de persoal total','Interinos','Mandos','Axentes por mando','Oficial xefe','Suboficial','Axentes primeiros','Axentes','Atestados','Outras situacións','Persoal por posto','titulares','interinos','Antigüidade (anos desde a data rexistrada)','Tramos de idade','Grupo / quenda','En activo','Non dispoñibles','Cobertura RPT','O Excel non ten a columna de posto (CBPUESTO)','O cadro de persoal fórmano {n} persoas: {i} interinos ({p}%) e {m} mandos.','Engade a columna FECHA_NACIMIENTO ao Excel','Grupos de traballo (TALDE)','Mañá','Tarde','Noite','Libre','Permiso','Baixa','Total','Efectivos por grupo','Outros grupos','Seguridade Cidadá','Baixas','Imprimir horizontal','Imprimir vertical']
    };
    const t = i => (T[typeof currentLang !== 'undefined' ? currentLang : 'es'] || T.es)[i];
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
    const norm = s => String(s).normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase();

    function toDate(v) {
        if (v instanceof Date) return v;
        if (typeof v === 'number') return new Date(Math.round((v - 25569) * 864e5));
        const m = String(v || '').match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
        return m ? new Date(+m[3], m[2] - 1, +m[1]) : null;
    }
    const years = d => Math.floor((Date.now() - d) / 31557600000);

    function pick(row, names) {
        const k = Object.keys(row).find(c => names.includes(norm(c)));
        return k ? row[k] : '';
    }
    // Se conserva el número profesional para poder revisar errores; sin nombres ni DNI
    function parseRows(rows) {
        return rows.map(r => {
            const birth = toDate(pick(r, ['FECHANACIMIENTO']));
            const by = +pick(r, ['ANIONACIMIENTO','ANONACIMIENTO']) || (birth && birth.getFullYear());
            const f = toDate(pick(r, ['FECHA']));
            return {
                num: String(pick(r, ['NUMEROPROFESIONAL','NUMPROFESIONAL'])).trim(),
                puesto: String(pick(r, ['CBPUESTO','PUESTO'])).trim(),
                fecha: f ? f.getTime() : null,
                nac: birth ? birth.getTime() : by ? new Date(by, 0, 1).getTime() : null,
                grupo: String(pick(r, ['GRUPO','TURNO'])).trim(),
                talde: String(pick(r, ['TALDE'])).trim(),
                sig: String(pick(r, ['SIGLAS'])).trim().toUpperCase(),
                sit: String(pick(r, ['SITUACION'])).trim()
            };
        }).filter(r => r.puesto || r.num);
    }
    function level(p) {
        const s = norm(p);
        if (s.includes('SUBOFICIAL')) return 10;
        if (s.includes('OFICIAL')) return 9;
        if (s.includes('PRIMERO')) return 11;
        if (s.includes('ATESTADOS')) return 13;
        return s.startsWith('AGENTE') ? 12 : 14;
    }
    const isInt = p => /INTERIN/.test(norm(p));
    const shift = s => s === 'B' ? 5 : /^\d*M$/.test(s) ? 0 : /^\d*T$/.test(s) ? 1 : /^\d*N$/.test(s) ? 2 : s === 'Q' ? 4 : /^(--|L-?)$/.test(s) ? 3 : 6;

    const ids = a => a && a.length ? ` data-ids="${esc(a.map(r => [r.num || '?', r.sig || '', r.sig === 'B' ? 'baja' : isInt(r.puesto) ? 'int' : ''].join('~')).sort().join('|'))}"` : '';
    const card = (label, val, a) => `<div class="org-card"${ids(a)}><b>${val}</b><span>${label}</span></div>`;
    function bars(title, list) { // [etiqueta, total, interinos, filas]
        const max = Math.max(1, ...list.map(x => x[1]));
        return `<div class="org-box"><h4>${title}</h4>` + list.map(([l, n, i = 0, a]) =>
            `<div class="org-row"${ids(a)}><span>${esc(l)}</span><div class="org-track"><i style="width:${(n - i) / max * 100}%"></i><i class="int" style="width:${i / max * 100}%"></i></div><b>${n}</b></div>`).join('') + '</div>';
    }
    const count = (arr, fn) => arr.reduce((o, r) => { const k = fn(r); if (k) o[k] = (o[k] || 0) + 1; return o; }, {});
    // Área suavizada por año exacto (sin sobrepasar los valores reales)
    function area(title, rows, val, range) { // range: eje mínimo fijo [desde, hasta]
        const by = {};
        rows.forEach(r => { const y = val(r); if (y != null && y >= 0) (by[y] = by[y] || []).push(r); });
        const keys = Object.keys(by).map(Number);
        if (!keys.length && !range) return '';
        const lo = range ? Math.min(range[0], ...keys) : Math.floor(Math.min(...keys) / 5) * 5;
        const hi = range ? Math.max(range[1], ...keys) : Math.floor(Math.max(...keys) / 5) * 5 + 5;
        const top = Math.max(1, ...keys.map(k => by[k].length));
        const x = y => 15 + (y - lo) / (hi - lo) * 970, py = n => 220 - n / top * 150;
        let d = `M${x(lo)},${py((by[lo] || []).length)}`;
        for (let y = lo + 1; y <= hi; y++) {
            const mid = (x(y - 1) + x(y)) / 2;
            d += `C${mid},${py((by[y - 1] || []).length)} ${mid},${py((by[y] || []).length)} ${x(y)},${py((by[y] || []).length)}`;
        }
        let ticks = '';
        for (let y = Math.ceil(lo / 5) * 5; y <= hi; y += 5) ticks += `<text x="${x(y)}" y="242">${y}</text>`;
        const placed = []; // evita que las etiquetas de años contiguos se solapen
        const tags = keys.map(k => {
            let ty = py(by[k].length) - 22;
            while (placed.some(([px, p]) => Math.abs(px - x(k)) < 23 && Math.abs(p - ty) < 20)) ty -= 21;
            placed.push([x(k), ty]);
            return `<g${ids(by[k])}><rect class="hit" x="${x(k) - 485 / (hi - lo)}" y="0" width="${970 / (hi - lo)}" height="250"/><rect class="tag" x="${x(k) - 11}" y="${ty}" width="22" height="19" rx="4"/><text class="val" x="${x(k)}" y="${ty + 14}">${by[k].length}</text></g>`;
        }).join('');
        return `<div class="org-box"><h4>${title}</h4><svg viewBox="0 -20 1000 270" class="org-area">
            <path class="fill" d="${d}L${x(hi)},220L${x(lo)},220Z"/><path class="line" d="${d}"/>${ticks}${tags}</svg>${keys.length ? '' : `<small>${t(26)}</small>`}</div>`;
    }

    function table(rows) {
        const list = rows.filter(r => r.talde);
        if (!list.length) return '';
        const cols = [0, 1, 2, 3, 4, 5, 6].filter(c => c < 6 || list.some(r => shift(r.sig) === 6));
        const cell = (a, cls = '') => `<td class="${cls}"${ids(a)}>${a.length || ''}</td>`;
        const line = (name, a) => `<tr><th>${esc(name)}</th>${cols.map(c => cell(a.filter(r => shift(r.sig) === c), c === 5 ? 'baja' : '')).join('')}${cell(a, 'tot')}</tr>`;
        const groups = [...new Set(list.map(r => r.talde))].sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
        return `<div class="org-box"><h4>${t(27)}</h4><table class="org-table">
            <tr><th></th>${cols.map(c => `<th title="${esc(t(c < 6 ? 28 + c : 14))}">${'MTNLPBO'[c]}</th>`).join('')}<th>${t(34)}</th></tr>
            ${groups.map(g => line(g, list.filter(r => r.talde === g))).join('')}${line(t(34), list)}</table><small class="org-key">${cols.map(c => `<b>${'MTNLPBO'[c]}</b> ${esc(t(c < 6 ? 28 + c : 14))}`).join(' · ')}</small></div>`;
    }
    // Grupos 1-5 (S.C. + AT apilados) y, aparte, los grupos sueltos
    function chart(rows) {
        const list = rows.filter(r => r.talde);
        if (!list.length) return '';
        const parse = r => r.talde.toUpperCase().match(/^(S\.?\s*C\.?|AT)\s*(\d+)$/);
        const nums = [...new Set(list.map(r => (parse(r) || [])[2]).filter(Boolean))].sort((a, b) => a - b);
        const of = (num, at) => list.filter(r => { const m = parse(r); return m && m[2] === num && (m[1] === 'AT') === at; });
        const max = Math.max(1, ...nums.map(n => of(n, false).length + of(n, true).length));
        // cada segmento se divide en titulares (color del grupo), interinos (naranja) y bajas (rojo)
        const seg = (a, cls) => {
            if (!a.length) return '';
            const baja = a.filter(r => r.sig === 'B'), inte = a.filter(r => r.sig !== 'B' && isInt(r.puesto));
            const ok = a.filter(r => r.sig !== 'B' && !isInt(r.puesto));
            const blk = (x, c) => x.length ? `<i class="${c}" style="height:${x.length / max * 120}px"${ids(x)}>${x.length}</i>` : '';
            return `<div class="org-seg">${blk(baja, 'baja')}${blk(inte, 'int')}${blk(ok, cls)}</div>`;
        };
        const cols = nums.map(n => {
            const sc = of(n, false), at = of(n, true), baja = [...sc, ...at].filter(r => r.sig === 'B');
            return `<div class="org-col"><b${ids([...sc, ...at])}>${sc.length + at.length}</b>${seg(at, 'at')}${seg(sc, 'sc')}<span>G${esc(n)}</span><em${ids(baja)}>${baja.length ? 'B ' + baja.length : '&nbsp;'}</em></div>`;
        }).join('');
        const loose = list.filter(r => !parse(r));
        const chips = [...new Set(loose.map(r => r.talde))].sort().map(g => {
            const a = loose.filter(r => r.talde === g);
            return `<span class="org-chip"${ids(a)}>${esc(g)} <b>${a.length}</b></span>`;
        }).join('');
        return `<div class="org-box"><h4>${t(35)}</h4><small class="org-legend"><em class="sc">■</em> ${t(37)} <em class="at">■</em> ${t(13)} <em class="int">■</em> ${t(6)} <em class="baja">■</em> ${t(33)}</small>
            <div class="org-cols">${cols}</div>${chips ? `<small>${t(36)}</small><div>${chips}</div>` : ''}</div>`;
    }
    function html(data) {
        const rows = data.rows, n = rows.length;
        const by = l => rows.filter(r => level(r.puesto) === l);
        const inter = rows.filter(r => isInt(r.puesto)).length;
        const mandos = [9, 10, 11].reduce((s, l) => s + by(l).length, 0);
        const ag = by(12).length + by(13).length;
        const pct = n ? Math.round(inter / n * 100) : 0;
        const baja = rows.filter(r => r.sig === 'B'), pctB = n ? Math.round(baja.length / n * 100) : 0;
        const node = l => {
            const a = by(l), i = a.filter(r => isInt(r.puesto)).length;
            return a.length ? `<div class="org-node"${ids(a)}><b>${a.length}</b><span>${t(l)}</span>${i ? `<small>${i} ${t(17)}</small>` : ''}</div>` : '';
        };
        const tier = ls => { const h = ls.map(node).join(''); return h ? `<div class="org-tier">${h}</div>` : ''; };
        const base = r => level(r.puesto) === 14 ? t(14) : r.puesto.replace(/\s*\(.*?\)/g, '');
        const group = (arr, fn) => arr.reduce((o, r) => { const k = fn(r); if (k) (o[k] = o[k] || []).push(r); return o; }, {});
        const list = Object.entries(group(rows, base)).sort((a, b) => b[1].length - a[1].length).map(([p, a]) =>
            [p, a.length, a.filter(r => level(r.puesto) !== 14 && isInt(r.puesto)).length, a]);

        let h = `<p>${t(25).replace('{n}', n).replace('{i}', inter).replace('{p}', pct).replace('{m}', mandos)}${rows.some(r => r.sig) ? ` ${t(38)}: ${baja.length} (${pctB}%).` : ''}</p>
        <div class="org-cards">${card(t(5), n, rows)}${card(t(6), `${inter} (${pct}%)`, rows.filter(r => isInt(r.puesto)))}${card(t(7), mandos, rows.filter(r => level(r.puesto) < 12))}${card(t(8), mandos ? (ag / mandos).toFixed(1) : '-')}`;
        if (rows.some(r => r.sit)) {
            const act = rows.filter(r => /^(EN)?ACTIV/.test(norm(r.sit))).length;
            h += card(t(21), act) + card(t(22), n - act);
        }
        if (rows.some(r => r.sig)) h += card(t(33), `${baja.length} (${pctB}%)`, baja);
        const rpt = data.rpt;
        if (rpt) h += card(t(23), `${Math.round(n / rpt * 100)}% (${n}/${rpt})`);
        h += `</div><div class="org-top"><div class="org-tree">${tier([9])}${tier([10])}${tier([11])}${tier([12, 13, 14])}</div>${chart(rows)}${table(rows)}</div><div class="org-grid">`;
        h += bars(`${t(15)} <small>■ ${t(16)} <em>■ ${t(17)}</em></small>`, list);
        h += area(t(19), rows, r => r.nac != null ? years(r.nac) : null, [20, 60]);
        const grupos = Object.entries(group(rows, r => r.grupo)).map(([g, a]) => [g, a.length, 0, a]);
        if (grupos.length) h += bars(t(20), grupos);
        return h + '</div>';
    }

    function render(msg) {
        let data = null;
        try { data = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
        const v = document.getElementById('org-view');
        v.innerHTML = `<div class="org-head"><h2>${t(0)}</h2><div>
            <label class="org-btn">${t(1)}<input type="file" accept=".xlsx,.xls,.csv" hidden></label>
            <button class="org-btn" data-print="l">${t(39)}</button><button class="org-btn" data-print="p">${t(40)}</button>
            <button class="org-btn" data-close>${t(2)}</button></div></div>
            ${msg ? `<p class="org-err">${msg}</p>` : ''}
            ${data ? `<small>${t(4)} ${new Date(data.at).toLocaleString()}</small>` + html(data) : `<p>${t(3)}</p>`}`;
        const tip = v.appendChild(document.createElement('div'));
        tip.className = 'org-tip';
        let current = null;
        v.onmousemove = v.onclick = e => {
            const el = e.target.closest('[data-ids]');
            if (el !== current) {
                current = el;
                tip.style.display = el ? 'grid' : 'none';
                if (!el) return;
                const list = el.getAttribute('data-ids').split('|');
                tip.innerHTML = `<b>${list.length}</b>` + list.map(i => { const [num, sig, cls] = i.split('~'); return `<span class="${esc(cls)}">${esc(num)} <small>${esc(sig)}</small></span>`; }).join('');
                tip.style.gridTemplateColumns = `repeat(${Math.min(4, Math.ceil(list.length / 12))},auto)`;
            }
            if (!el) return;
            const w = tip.offsetWidth, h = tip.offsetHeight;
            const left = e.clientX + 16 + w > innerWidth ? e.clientX - w - 16 : e.clientX + 16;
            tip.style.left = Math.max(8, left) + 'px';
            tip.style.top = Math.max(8, Math.min(e.clientY - h / 2, innerHeight - h - 8)) + 'px';
        };
        v.onmouseleave = () => { current = null; tip.style.display = 'none'; };
        v.onscroll = () => { current = null; tip.style.display = 'none'; };
        v.querySelector('input').onchange = e => load(e.target.files[0]);
        v.querySelector('[data-close]').onclick = () => v.remove();
        v.querySelectorAll('[data-print]').forEach(b => b.onclick = () => print(b.dataset.print));
    }
    async function load(file) {
        if (!file) return;
        try {
            const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' });
            const sheet = name => XLSX.utils.sheet_to_json(wb.Sheets[name], { defval: '' });
            const rows = parseRows(sheet(wb.SheetNames[0]));
            if (!rows.length) return render(t(24));
            const rptName = wb.SheetNames.find(s => norm(s) === 'RPT');
            const rpt = rptName ? sheet(rptName).reduce((s, r) => s + (+pick(r, ['DOTACION']) || 0), 0) : 0;
            localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), rows, rpt }));
            render();
        } catch (e) { render(esc(e.message)); }
    }
    // Impresión A4 con márgenes de 8 mm: se fija el ancho útil de la hoja y se reduce (zoom) para que quepa en una página
    function print(o) {
        const v = document.getElementById('org-view');
        const [pw, ph] = o === 'l' ? [1062, 733] : [733, 1062];
        const st = document.head.appendChild(document.createElement('style'));
        st.textContent = `@page{size:A4 ${o === 'l' ? 'landscape' : 'portrait'};margin:8mm}`;
        v.classList.add('org-printing', o === 'l' ? 'org-pl' : 'org-pp');
        v.style.width = pw + 'px';
        const z = Math.min(1, ph / v.offsetHeight);
        v.style.width = pw / z + 'px';
        v.style.zoom = z;
        const done = () => { v.classList.remove('org-printing', 'org-pl', 'org-pp'); v.style.width = v.style.zoom = ''; st.remove(); window.removeEventListener('afterprint', done); };
        window.addEventListener('afterprint', done);
        setTimeout(() => window.print(), 100);
    }
    function open() {
        let v = document.getElementById('org-view');
        if (!v) { v = document.createElement('div'); v.id = 'org-view'; document.body.appendChild(v); }
        render();
    }
    return { open, parseRows, html };
})();
