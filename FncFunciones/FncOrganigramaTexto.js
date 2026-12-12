/* Generador de texto del organigrama para presentar a la parte política o social.
   Recibe solo estadísticas agregadas (nunca números de agente) y devuelve texto en el idioma activo. */
const FncOrganigramaTexto = (function () {
    const L = {
        es: { loc: 'es-ES', ui: ['Generador de texto', 'Copiar', 'Copiado', 'Descargar .txt', 'Cerrar', 'Solo datos agregados: no incluye números de agente.'],
            title: 'Plantilla de la Policía Municipal', date: 'Datos a {fecha}',
            p1: 'La plantilla de la Policía Municipal está compuesta por {n} agentes{sexo}.',
            sexo: ': {h} hombres ({ph}) y {m} mujeres ({pm})', sexo3: ': {h} hombres ({ph}), {m} mujeres ({pm}) y {s} sin indicar ({ps})',
            p2: 'El {pi} de la plantilla ({i} agentes) es personal interino{baja}.', baja: ' y {b} agentes ({pb}) se encuentran de baja', int: ' (interinos: {i})',
            p3: 'Estructura por puestos: {lista}. Hay {mandos} mandos, lo que supone {ratio} agentes por mando.',
            p4: 'Grupos de trabajo: la plantilla operativa se organiza en {k} grupos (cada uno con {sc} y {at}): {lista}.', grupo: 'grupo {g}: {t} agentes ({a} {sc} y {b} {at})', p4o: 'Otros efectivos fuera de estos grupos: {otros}.',
            p5: 'Situación por turnos en la fecha de los datos: {lista}.',
            p6: 'La edad media es de {media} años (mediana {med}), con edades entre {min} y {max} años. Por tramos: {lista}.', tramo: '{label} años: {n} ({p})', p6m: 'El tramo más numeroso es el de {label} años ({p}).' },
        eu: { loc: 'eu-ES', ui: ['Testu-sortzailea', 'Kopiatu', 'Kopiatuta', 'Deskargatu .txt', 'Itxi', 'Datu agregatuak soilik: ez ditu agente-zenbakiak jasotzen.'],
            title: 'Udaltzaingoaren plantilla', date: 'Datuak: {fecha}',
            p1: 'Udaltzaingoaren plantilla {n} agentek osatzen dute{sexo}.',
            sexo: ': {h} gizon ({ph}) eta {m} emakume ({pm})', sexo3: ': {h} gizon ({ph}), {m} emakume ({pm}) eta {s} zehaztu gabe ({ps})',
            p2: 'Plantillaren {pi} ({i} agente) bitarteko langileak dira{baja}.', baja: ' eta {b} agente ({pb}) baja hartuta daude', int: ' (bitarteko: {i})',
            p3: 'Lanpostuen egitura: {lista}. {mandos} aginte daude, hau da, {ratio} agente aginte bakoitzeko.',
            p4: 'Lan-taldeak: plantilla operatiboa {k} taldetan antolatzen da (bakoitzean {sc} eta {at}): {lista}.', grupo: '{g}. taldea: {t} agente ({a} {sc} eta {b} {at})', p4o: 'Talde horietatik kanpoko beste efektibo batzuk: {otros}.',
            p5: 'Txandaka, datuen datan: {lista}.',
            p6: 'Batez besteko adina {media} urtekoa da (mediana {med}), {min} eta {max} urte artekoak. Tarteka: {lista}.', tramo: '{label} urte: {n} ({p})', p6m: 'Tarte ugariena {label} urtekoa da ({p}).' },
        ca: { loc: 'ca-ES', ui: ['Generador de text', 'Copiar', 'Copiat', 'Descarregar .txt', 'Tancar', 'Només dades agregades: no inclou números d’agent.'],
            title: 'Plantilla de la Policia Municipal', date: 'Dades a {fecha}',
            p1: 'La plantilla de la Policia Municipal està composta per {n} agents{sexo}.',
            sexo: ': {h} homes ({ph}) i {m} dones ({pm})', sexo3: ': {h} homes ({ph}), {m} dones ({pm}) i {s} sense indicar ({ps})',
            p2: 'El {pi} de la plantilla ({i} agents) és personal interí{baja}.', baja: ' i {b} agents ({pb}) es troben de baixa', int: ' (interins: {i})',
            p3: 'Estructura per llocs: {lista}. Hi ha {mandos} comandaments, és a dir, {ratio} agents per comandament.',
            p4: 'Grups de treball: la plantilla operativa s’organitza en {k} grups (cadascun amb {sc} i {at}): {lista}.', grupo: 'grup {g}: {t} agents ({a} {sc} i {b} {at})', p4o: 'Altres efectius fora d’aquests grups: {otros}.',
            p5: 'Situació per torns a la data de les dades: {lista}.',
            p6: 'L’edat mitjana és de {media} anys (mediana {med}), amb edats entre {min} i {max} anys. Per trams: {lista}.', tramo: '{label} anys: {n} ({p})', p6m: 'El tram més nombrós és el de {label} anys ({p}).' },
        gl: { loc: 'gl-ES', ui: ['Xerador de texto', 'Copiar', 'Copiado', 'Descargar .txt', 'Pechar', 'Só datos agregados: non inclúe números de axente.'],
            title: 'Cadro de persoal da Policía Municipal', date: 'Datos a {fecha}',
            p1: 'O cadro de persoal da Policía Municipal está formado por {n} axentes{sexo}.',
            sexo: ': {h} homes ({ph}) e {m} mulleres ({pm})', sexo3: ': {h} homes ({ph}), {m} mulleres ({pm}) e {s} sen indicar ({ps})',
            p2: 'O {pi} do cadro de persoal ({i} axentes) é persoal interino{baja}.', baja: ' e {b} axentes ({pb}) están de baixa', int: ' (interinos: {i})',
            p3: 'Estrutura por postos: {lista}. Hai {mandos} mandos, o que supón {ratio} axentes por mando.',
            p4: 'Grupos de traballo: o persoal operativo organízase en {k} grupos (cada un con {sc} e {at}): {lista}.', grupo: 'grupo {g}: {t} axentes ({a} {sc} e {b} {at})', p4o: 'Outros efectivos fóra destes grupos: {otros}.',
            p5: 'Situación por quendas na data dos datos: {lista}.',
            p6: 'A idade media é de {media} anos (mediana {med}), con idades entre {min} e {max} anos. Por tramos: {lista}.', tramo: '{label} anos: {n} ({p})', p6m: 'O tramo máis numeroso é o de {label} anos ({p}).' }
    };
    const lang = () => (typeof currentLang !== 'undefined' && L[currentLang]) ? currentLang : 'es';
    const f = (tpl, o) => tpl.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m);
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

    function generar(S, lg = lang()) {
        const g = L[lg] || L.es;
        const pc = p => lg === 'eu' ? `% ${p}` : `${p} %`;
        const pr = k => S.n ? Math.round(k / S.n * 100) : 0;
        const nf = x => x.toLocaleString(g.loc, { maximumFractionDigits: 1 });
        const out = [g.title, f(g.date, { fecha: new Date(S.fecha).toLocaleDateString(g.loc) }), ''];
        const sexo = S.hasSex ? f(S.sin ? g.sexo3 : g.sexo, { h: S.hom, ph: pc(pr(S.hom)), m: S.muj, pm: pc(pr(S.muj)), s: S.sin, ps: pc(pr(S.sin)) }) : '';
        out.push(f(g.p1, { n: S.n, sexo }), '');
        out.push(f(g.p2, { pi: pc(pr(S.inter)), i: S.inter, baja: S.hasBaja ? f(g.baja, { b: S.baja, pb: pc(pr(S.baja)) }) : '' }), '');
        out.push(f(g.p3, { lista: S.puestos.map(p => `${p.n} ${p.label}` + (p.i ? f(g.int, { i: p.i }) : '')).join(', '), mandos: S.mandos, ratio: nf(S.ratio) }), '');
        if (S.grupos.length) {
            let t = f(g.p4, { k: S.grupos.length, sc: S.lab.sc, at: S.lab.at, lista: S.grupos.map(x => f(g.grupo, { g: x.g, t: x.sc + x.at, a: x.sc, b: x.at, sc: S.lab.sc, at: S.lab.at })).join('; ') });
            if (S.sueltos.length) t += ' ' + f(g.p4o, { otros: S.sueltos.map(s => `${s.name} (${s.n})`).join(', ') });
            out.push(t, '');
        }
        if (S.turnos) out.push(f(g.p5, { lista: S.turnos.map(x => `${x.n} ${x.label}`).join(', ') }), '');
        if (S.edad) {
            const e = S.edad, top = e.tramos.reduce((a, b) => b.n > a.n ? b : a);
            out.push(f(g.p6, { media: nf(e.media), med: nf(e.mediana), min: e.min, max: e.max, lista: e.tramos.map(x => f(g.tramo, { label: x.label, n: x.n, p: pc(pr(x.n)) })).join('; ') }) + ' ' + f(g.p6m, { label: top.label, p: pc(pr(top.n)) }), '');
        }
        return out.join('\n').trim() + '\n';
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
            if (a === 'copy') {
                try { await navigator.clipboard.writeText(ta.value); } catch (_) { ta.select(); document.execCommand('copy'); }
                e.target.textContent = g.ui[2];
            }
            if (a === 'dl') {
                const l = document.createElement('a');
                l.href = URL.createObjectURL(new Blob(['\ufeff' + ta.value], { type: 'text/plain;charset=utf-8' }));
                l.download = 'Plantilla_Policia_Municipal.txt';
                l.click();
                setTimeout(() => URL.revokeObjectURL(l.href), 1000);
            }
        };
    }
    return { generar, abrir };
})();
