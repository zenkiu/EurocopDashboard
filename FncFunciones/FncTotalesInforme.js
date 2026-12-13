/* Informe explicado en texto (.txt) de los datos filtrados en "Totales generales", para la parte política o social.
   Recibe solo estadísticas agregadas (nunca filas ni datos de personas) y escribe en el idioma activo. */
const FncTotalesInforme = (function () {
    const L = {
        es: { loc: 'es-ES', ui: ['Informe de los datos filtrados', 'Copiar', 'Copiado', 'Descargar .txt', 'Cerrar', 'Se genera con los filtros actuales y solo contiene datos agregados. Puedes editarlo antes de copiarlo.'],
            title: 'INFORME ESTADÍSTICO', gen: 'Generado el {d}',
            h1: '1. QUÉ SE HA CONSULTADO', data: 'Datos analizados: {l}.', per: 'Periodo con datos: del {a} al {b}.',
            fyAll: 'Años: todos los disponibles.', fy: 'Años: {l}.', fmAll: 'Meses: todos.', fm: 'Meses: {l}.', fdAll: 'Días del mes: todos.', fd: 'Días del mes: del {a} al {b}.', fx: 'Fechas exactas consultadas: del {a} al {b}.',
            what: 'Cada cifra es un recuento de registros anotados en el periodo consultado.',
            h2: '2. RESUMEN', sum: 'En el periodo consultado hay {t} registros en total, repartidos en {n} tipo(s) de datos.', days: 'Hay actividad registrada en {n} días distintos, con una media de {m} registros por día.', maxd: 'El día de mayor actividad fue el {d}, con {v} registros.',
            h3: '3. EVOLUCIÓN POR AÑOS', yl: '- {y}: {t} registros{v}', yv: ' ({p} respecto a {py})', ymax: 'Entre los años completos, el que más registros tuvo fue {y} ({v}) y el que menos, {y2} ({v2}).',
            h4: '4. DISTRIBUCIÓN POR MESES', ml: '- {m}: {t} registros ({p} del total)', mmax: 'El mes con más actividad es {m} y el de menos, {m2}.',
            h5: '5. DÍAS DE LA SEMANA', wmax: 'El día de la semana con más actividad es {w} y el de menos, {w2}.',
            h6: '6. DETALLE POR TIPO DE DATO', cl: '- {n}: {t} registros ({p} del total).', cb: ' Mejor año: {y} ({v}).', ce: ' De {a} a {b}: {c}.', co: '- Otros {k} tipos de datos: {t} registros ({p} del total).',
            h7: '7. NOTAS Y LIMITACIONES', nInc: 'Año(s) incompleto(s), marcados con asterisco (*): {l}. Sus cifras no son comparables con las de un año completo.', nMiss: 'Días sin registro en la serie: {l}.', nNo: '{n} fila(s) sin fecha no se han podido incluir ({v} registros).',
            nFin: 'Las cifras son recuentos de registros anotados: un cambio entre años puede deberse a cambios en la forma de registrar y no solo a más o menos actividad.', nSum: 'Cuando se eligen varios tipos de datos, las cifras globales suman todos ellos.' },
        eu: { loc: 'eu-ES', ui: ['Iragazitako datuen txostena', 'Kopiatu', 'Kopiatuta', 'Deskargatu .txt', 'Itxi', 'Uneko iragazkiekin sortzen da eta datu agregatuak soilik ditu. Kopiatu aurretik edita dezakezu.'],
            title: 'TXOSTEN ESTATISTIKOA', gen: 'Sortze-data: {d}',
            h1: '1. ZER KONTSULTATU DEN', data: 'Aztertutako datuak: {l}.', per: 'Datuak dituen aldia: {a} - {b}.',
            fyAll: 'Urteak: eskuragarri daudenak guztiak.', fy: 'Urteak: {l}.', fmAll: 'Hilabeteak: guztiak.', fm: 'Hilabeteak: {l}.', fdAll: 'Hilabeteko egunak: guztiak.', fd: 'Hilabeteko egunak: {a} - {b}.', fx: 'Kontsultatutako data zehatzak: {a} - {b}.',
            what: 'Zifra bakoitza kontsultatutako aldian idatzitako erregistroen zenbaketa da.',
            h2: '2. LABURPENA', sum: 'Kontsultatutako aldian {t} erregistro daude guztira, {n} datu motatan banatuta.', days: '{n} egun desberdinetan dago jarduera erregistratuta, egunean batez beste {m} erregistrorekin.', maxd: 'Jarduera handieneko eguna {d} izan zen, {v} erregistrorekin.',
            h3: '3. URTEZ URTEKO BILAKAERA', yl: '- {y}: {t} erregistro{v}', yv: ' ({py}rekin alderatuta {p})', ymax: 'Urte osoen artean, erregistro gehien {y} urtean izan ziren ({v}) eta gutxien {y2} urtean ({v2}).',
            h4: '4. HILABETEKO BANAKETA', ml: '- {m}: {t} erregistro (guztiaren {p})', mmax: 'Jarduera handieneko hilabetea {m} da eta txikienekoa {m2}.',
            h5: '5. ASTEKO EGUNAK', wmax: 'Jarduera handieneko asteguna {w} da eta txikienekoa {w2}.',
            h6: '6. DATU MOTA BAKOITZAREN XEHETASUNA', cl: '- {n}: {t} erregistro (guztiaren {p}).', cb: ' Urterik onena: {y} ({v}).', ce: ' {a}tik {b}ra: {c}.', co: '- Beste {k} datu mota: {t} erregistro (guztiaren {p}).',
            h7: '7. OHARRAK ETA MUGAK', nInc: 'Osatu gabeko urtea(k), izartxoz (*) markatuak: {l}. Haien zifrak ezin dira urte oso batekoekin alderatu.', nMiss: 'Seriean erregistrorik gabeko egunak: {l}.', nNo: 'Datarik gabeko {n} errenkada ezin izan da sartu ({v} erregistro).',
            nFin: 'Zifrak idatzitako erregistroen zenbaketak dira: urteen arteko aldaketa erregistratzeko moduaren aldaketek eragin dezakete, ez soilik jarduera handiagoak edo txikiagoak.', nSum: 'Datu mota bat baino gehiago hautatzen direnean, zifra globalek guztiak batzen dituzte.' },
        ca: { loc: 'ca-ES', ui: ['Informe de les dades filtrades', 'Copiar', 'Copiat', 'Descarregar .txt', 'Tancar', 'Es genera amb els filtres actuals i només conté dades agregades. Pots editar-lo abans de copiar-lo.'],
            title: 'INFORME ESTADÍSTIC', gen: 'Generat el {d}',
            h1: '1. QUÈ S’HA CONSULTAT', data: 'Dades analitzades: {l}.', per: 'Període amb dades: del {a} al {b}.',
            fyAll: 'Anys: tots els disponibles.', fy: 'Anys: {l}.', fmAll: 'Mesos: tots.', fm: 'Mesos: {l}.', fdAll: 'Dies del mes: tots.', fd: 'Dies del mes: del {a} al {b}.', fx: 'Dates exactes consultades: del {a} al {b}.',
            what: 'Cada xifra és un recompte de registres anotats en el període consultat.',
            h2: '2. RESUM', sum: 'En el període consultat hi ha {t} registres en total, repartits en {n} tipus de dades.', days: 'Hi ha activitat registrada en {n} dies diferents, amb una mitjana de {m} registres per dia.', maxd: 'El dia de més activitat va ser el {d}, amb {v} registres.',
            h3: '3. EVOLUCIÓ PER ANYS', yl: '- {y}: {t} registres{v}', yv: ' ({p} respecte a {py})', ymax: 'Entre els anys complets, el que més registres va tenir va ser {y} ({v}) i el que menys, {y2} ({v2}).',
            h4: '4. DISTRIBUCIÓ PER MESOS', ml: '- {m}: {t} registres ({p} del total)', mmax: 'El mes amb més activitat és {m} i el de menys, {m2}.',
            h5: '5. DIES DE LA SETMANA', wmax: 'El dia de la setmana amb més activitat és {w} i el de menys, {w2}.',
            h6: '6. DETALL PER TIPUS DE DADA', cl: '- {n}: {t} registres ({p} del total).', cb: ' Millor any: {y} ({v}).', ce: ' De {a} a {b}: {c}.', co: '- Altres {k} tipus de dades: {t} registres ({p} del total).',
            h7: '7. NOTES I LIMITACIONS', nInc: 'Any(s) incomplet(s), marcats amb asterisc (*): {l}. Les seves xifres no són comparables amb les d’un any complet.', nMiss: 'Dies sense registre a la sèrie: {l}.', nNo: '{n} fila(es) sense data no s’han pogut incloure ({v} registres).',
            nFin: 'Les xifres són recomptes de registres anotats: un canvi entre anys pot ser degut a canvis en la manera de registrar i no només a més o menys activitat.', nSum: 'Quan es trien diversos tipus de dades, les xifres globals els sumen tots.' },
        gl: { loc: 'gl-ES', ui: ['Informe dos datos filtrados', 'Copiar', 'Copiado', 'Descargar .txt', 'Pechar', 'Xérase cos filtros actuais e só contén datos agregados. Podes editalo antes de copialo.'],
            title: 'INFORME ESTATÍSTICO', gen: 'Xerado o {d}',
            h1: '1. QUE SE CONSULTOU', data: 'Datos analizados: {l}.', per: 'Período con datos: do {a} ao {b}.',
            fyAll: 'Anos: todos os dispoñibles.', fy: 'Anos: {l}.', fmAll: 'Meses: todos.', fm: 'Meses: {l}.', fdAll: 'Días do mes: todos.', fd: 'Días do mes: do {a} ao {b}.', fx: 'Datas exactas consultadas: do {a} ao {b}.',
            what: 'Cada cifra é unha contaxe de rexistros anotados no período consultado.',
            h2: '2. RESUMO', sum: 'No período consultado hai {t} rexistros en total, repartidos en {n} tipos de datos.', days: 'Hai actividade rexistrada en {n} días distintos, cunha media de {m} rexistros por día.', maxd: 'O día de maior actividade foi o {d}, con {v} rexistros.',
            h3: '3. EVOLUCIÓN POR ANOS', yl: '- {y}: {t} rexistros{v}', yv: ' ({p} respecto a {py})', ymax: 'Entre os anos completos, o que máis rexistros tivo foi {y} ({v}) e o que menos, {y2} ({v2}).',
            h4: '4. DISTRIBUCIÓN POR MESES', ml: '- {m}: {t} rexistros ({p} do total)', mmax: 'O mes con máis actividade é {m} e o de menos, {m2}.',
            h5: '5. DÍAS DA SEMANA', wmax: 'O día da semana con máis actividade é {w} e o de menos, {w2}.',
            h6: '6. DETALLE POR TIPO DE DATO', cl: '- {n}: {t} rexistros ({p} do total).', cb: ' Mellor ano: {y} ({v}).', ce: ' De {a} a {b}: {c}.', co: '- Outros {k} tipos de datos: {t} rexistros ({p} do total).',
            h7: '7. NOTAS E LIMITACIÓNS', nInc: 'Ano(s) incompleto(s), marcados con asterisco (*): {l}. As súas cifras non son comparables coas dun ano completo.', nMiss: 'Días sen rexistro na serie: {l}.', nNo: '{n} fila(s) sen data non se puideron incluír ({v} rexistros).',
            nFin: 'As cifras son contaxes de rexistros anotados: un cambio entre anos pode deberse a cambios na forma de rexistrar e non só a máis ou menos actividade.', nSum: 'Cando se escollen varios tipos de datos, as cifras globais súmanos todos.' }
    };
    const lang = () => (typeof currentLang !== 'undefined' && L[currentLang]) ? currentLang : 'es';
    const f = (tpl, o) => tpl.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

    function generar(S, lg = lang()) {
        const g = L[lg] || L.es, loc = g.loc;
        const n = x => Math.round(x).toLocaleString(loc);
        const pc = (p, sign) => { const v = (Math.round(p * 10) / 10).toLocaleString(loc), t = sign && p > 0 ? '+' + v : v; return lg === 'eu' ? `% ${t}` : `${t} %`; };
        const share = v => S.total ? pc(v / S.total * 100) : pc(0);
        const date = t => new Date(t).toLocaleDateString(loc);
        const mon = m => new Date(2000, m, 1).toLocaleDateString(loc, { month: 'long' });
        const wd = i => new Date(2024, 0, 1 + i).toLocaleDateString(loc, { weekday: 'long' });         // 1-ene-2024 fue lunes
        const rng = a => { const o = []; let i = 0; while (i < a.length) { let j = i; while (j + 1 < a.length && a[j + 1] === a[j] + 1) j++; o.push(j - i >= 2 ? `${a[i]}–${a[j]}` : a.slice(i, j + 1).join(', ')); i = j + 1; } return o.join(', '); };
        const out = [`${g.title} — ${S.title}`, f(g.gen, { d: date(S.fecha) }), '', g.h1];
        out.push(f(g.data, { l: S.cols.map(c => c.name).join(', ') }), f(g.per, { a: date(S.from), b: date(S.to) }));
        if (S.exact) out.push(f(g.fx, { a: date(S.exact[0]), b: date(S.exact[1]) }));
        else {
            out.push(S.yearsAll ? g.fyAll : f(g.fy, { l: rng(S.years) }), S.monthsAll ? g.fmAll : f(g.fm, { l: S.months.map(mon).join(', ') }), S.d0 === 1 && S.d1 === 31 ? g.fdAll : f(g.fd, { a: S.d0, b: S.d1 }));
        }
        out.push(g.what, '', g.h2, f(g.sum, { t: n(S.total), n: S.cols.length }));
        if (S.days.n) out.push(f(g.days, { n: n(S.days.n), m: (Math.round(S.days.avg * 10) / 10).toLocaleString(loc) }), f(g.maxd, { d: date(S.days.max.t), v: n(S.days.max.v) }));
        if (S.byYear.length) {
            out.push('', g.h3);
            S.byYear.forEach((y, i) => {
                const prev = S.byYear[i - 1], ok = prev && prev.y === y.y - 1 && prev.total > 0 && !y.inc && !prev.inc;
                out.push(f(g.yl, { y: y.y + (y.inc ? '*' : ''), t: n(y.total), v: ok ? f(g.yv, { p: pc((y.total / prev.total - 1) * 100, true), py: prev.y }) : '' }));
            });
            const full = S.byYear.filter(y => !y.inc);
            if (full.length > 1) { const hi = full.reduce((a, b) => b.total > a.total ? b : a), lo = full.reduce((a, b) => b.total < a.total ? b : a); out.push(f(g.ymax, { y: hi.y, v: n(hi.total), y2: lo.y, v2: n(lo.total) })); }
        }
        if (S.byMonth.length) {
            out.push('', g.h4, ...S.byMonth.map(m => f(g.ml, { m: mon(m.m), t: n(m.total), p: share(m.total) })));
            if (S.byMonth.length > 1) { const hi = S.byMonth.reduce((a, b) => b.total > a.total ? b : a), lo = S.byMonth.reduce((a, b) => b.total < a.total ? b : a); out.push(f(g.mmax, { m: mon(hi.m), m2: mon(lo.m) })); }
        }
        if (S.byWeekday.some(v => v > 0)) {
            const all = S.byWeekday.map((total, i) => ({ i, total })), hi = all.reduce((a, b) => b.total > a.total ? b : a), lo = all.reduce((a, b) => b.total < a.total ? b : a);
            out.push('', g.h5, ...all.map(w => f(g.ml, { m: wd(w.i), t: n(w.total), p: share(w.total) })), f(g.wmax, { w: wd(hi.i), w2: wd(lo.i) }));
        }
        out.push('', g.h6);
        S.cols.slice(0, 10).forEach(c => out.push(f(g.cl, { n: c.name, t: n(c.total), p: share(c.total) }) + (c.best ? f(g.cb, { y: c.best.y, v: n(c.best.v) }) : '') + (c.change ? f(g.ce, { a: c.change.a, b: c.change.b, c: pc(c.change.p, true) }) : '')));
        if (S.cols.length > 10) { const rest = S.cols.slice(10).reduce((x, c) => x + c.total, 0); out.push(f(g.co, { k: S.cols.length - 10, t: n(rest), p: share(rest) })); }
        out.push('', g.h7);
        if (S.incomplete.length) out.push('- ' + f(g.nInc, { l: S.incomplete.join(', ') }));
        if (S.missing.length) out.push('- ' + f(g.nMiss, { l: S.missing.join(', ') }));
        if (S.nod) out.push('- ' + f(g.nNo, { n: S.nod, v: n(S.nodv) }));
        if (S.cols.length > 1) out.push('- ' + g.nSum);
        out.push('- ' + g.nFin);
        return out.join('\n') + '\n';
    }

    function abrir(S, host) {
        const g = L[lang()], text = generar(S);
        host.querySelector('.org-modal')?.remove();
        const m = host.appendChild(document.createElement('div'));
        m.className = 'org-modal';
        m.innerHTML = `<div class="org-modal-box"><h3>${esc(g.ui[0])}</h3><small>${esc(g.ui[5])}</small>
            <textarea spellcheck="false">${esc(text)}</textarea>
            <div><button class="org-btn" data-a="copy">${esc(g.ui[1])}</button><button class="org-btn" data-a="dl">${esc(g.ui[3])}</button><button class="org-btn" data-a="x">${esc(g.ui[4])}</button></div></div>`;
        const ta = m.querySelector('textarea');
        m.onclick = async e => {
            const a = e.target.dataset.a;
            if (a === 'x' || e.target === m) m.remove();
            if (a === 'copy') { try { await navigator.clipboard.writeText(ta.value); } catch (_) { ta.select(); document.execCommand('copy'); } e.target.textContent = g.ui[2]; }
            if (a === 'dl') {
                const l = document.createElement('a'), d = new Date();
                l.href = URL.createObjectURL(new Blob(['\ufeff' + ta.value], { type: 'text/plain;charset=utf-8' }));
                l.download = `Informe_totales_${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.txt`;
                l.click();
                setTimeout(() => URL.revokeObjectURL(l.href), 1000);
            }
        };
    }
    return { generar, abrir };
})();
