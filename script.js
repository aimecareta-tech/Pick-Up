document.addEventListener('DOMContentLoaded', () => {

    const $ = (id) => document.getElementById(id);
    const money = (n) => `$${n.toFixed(2)}`;

    /* ========================================================
       1. EL LABORATORIO: BALANCE, NIVELES Y PRECIO EN VIVO
       --------------------------------------------------------
       Balance = Café + Leche + Jarabe = 100%.
       - Café y jarabe se mueven en pasos de 5% con sus topes de salud.
       - La leche es siempre el resto, así todos los controles se
         comportan igual (solo se mueve la leche al compensar).
       - Tapioca, azúcar y hielo se eligen por niveles.
       ======================================================== */

    const LIMITS = { cafe: 40, jarabe: 20 };
    const STEP = 5;

    const PRICING = {
        base: 50,
        leche: { Entera: 0, Deslactosada: 5, Almendra: 12, Avena: 12 },
        jarabe: { sin_sabor: 0, vainilla: 10, caramelo: 10, matcha: 15, taro: 15, pumpkin: 15 },
        tapioca: { Nada: 0, Poca: 5, Regular: 8, Mucho: 12 },
        azucar: { Nada: 0, Regular: 0, Normal: 0, Mucha: 0 }
    };

    const SYRUP_NAMES = {
        sin_sabor: 'Sin jarabe', vainilla: 'Vainilla', caramelo: 'Caramelo',
        matcha: 'Matcha', taro: 'Taro', pumpkin: 'Pumpkin'
    };

    // Altura visual de los frascos de tapioca y azúcar según el nivel
    const LEVEL_FILL = {
        tapioca: { Nada: 0, Poca: 30, Regular: 60, Mucho: 90 },
        azucar: { Nada: 0, Regular: 30, Normal: 60, Mucha: 90 }
    };

    const state = { cafe: 25, jarabe: 10 };

    const clamp = (v, max) => Math.max(0, Math.min(v, max));
    const snap = (v) => Math.round(v / STEP) * STEP;
    const getLeche = () => 100 - state.cafe - state.jarabe;
    const getRadio = (name) => {
        const el = document.querySelector(`input[name="${name}"]:checked`);
        return el ? el.value : null;
    };
    const setRadio = (name, value) => {
        const el = document.querySelector(`input[name="${name}"][value="${value}"]`);
        if (el) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); }
    };

    function computePrice() {
        const milk = $('tipo-leche').value;
        const syrup = $('tipo-jarabe').value;
        const tapioca = getRadio('tapioca');

        const lines = [{ label: 'Bebida base', amount: PRICING.base }];
        if (PRICING.leche[milk] > 0) lines.push({ label: `Leche ${milk.toLowerCase()}`, amount: PRICING.leche[milk] });
        if (PRICING.jarabe[syrup] > 0) lines.push({ label: `Jarabe de ${SYRUP_NAMES[syrup].toLowerCase()}`, amount: PRICING.jarabe[syrup] });
        if (PRICING.tapioca[tapioca] > 0) lines.push({ label: `Tapioca (${tapioca.toLowerCase()})`, amount: PRICING.tapioca[tapioca] });

        const total = lines.reduce((sum, l) => sum + l.amount, 0);
        return { total, lines };
    }

    function getSpec() {
        const caliente = getRadio('temperatura') === 'Caliente';
        return {
            temperatura: getRadio('temperatura'),
            hielo: caliente ? null : getRadio('hielo'),
            cafe: state.cafe,
            leche: getLeche(),
            jarabe: state.jarabe,
            tipoLeche: $('tipo-leche').value,
            tipoJarabe: $('tipo-jarabe').value,
            tapioca: getRadio('tapioca'),
            azucar: getRadio('azucar')
        };
    }

    function describeSpec(spec) {
        const parts = [spec.temperatura];
        if (spec.hielo) parts.push(`Hielo ${spec.hielo.toLowerCase()}`);
        parts.push(`Café ${spec.cafe}%`);
        parts.push(`Leche ${spec.tipoLeche.toLowerCase()} ${spec.leche}%`);
        parts.push(spec.jarabe > 0 ? `Jarabe ${SYRUP_NAMES[spec.tipoJarabe].toLowerCase()} ${spec.jarabe}%` : 'Sin jarabe');
        parts.push(`Tapioca ${spec.tapioca.toLowerCase()}`);
        parts.push(`Azúcar ${spec.azucar.toLowerCase()}`);
        return parts.join(' · ');
    }

    function syncJarabeVisualColor() {
        const selectJarabe = $('tipo-jarabe');
        const liqJarabe = $('liq-jarabe');
        if (!selectJarabe || !liqJarabe) return;

        liqJarabe.className = 'liquid liq-jarabe';
        const flavor = selectJarabe.value;
        if (flavor !== 'sin_sabor') liqJarabe.classList.add(`liq-jarabe-${flavor}`);

        const opt = selectJarabe.options[selectJarabe.selectedIndex];
        if (opt && opt.dataset.color) {
            document.documentElement.style.setProperty('--syrup-color', opt.dataset.color);
        }
    }

    let lastPrice = null;

    function updateUI() {
        const leche = getLeche();
        const sinJarabe = $('tipo-jarabe').value === 'sin_sabor';

        // Café y jarabe: valor, relleno del slider y frasco
        [['cafe', state.cafe], ['jarabe', state.jarabe]].forEach(([id, value]) => {
            const slider = $(`slider-${id}`);
            slider.value = value;
            slider.style.setProperty('--fill', `${(value / LIMITS[id]) * 100}%`);
            $(`val-${id}`).textContent = `${value}%`;
            $(`liq-${id}`).style.height = `${value}%`;
            $(`leg-${id}`).textContent = `${value}%`;
            $(`bar-${id}`).style.width = `${value}%`;
        });
        $('slider-jarabe').disabled = sinJarabe;

        // Leche: siempre completa el balance
        $('val-leche').textContent = `${leche}%`;
        $('meter-leche').style.width = `${leche}%`;
        $('liq-leche').style.height = `${leche}%`;
        $('leg-leche').textContent = `${leche}%`;
        $('bar-leche').style.width = `${leche}%`;
        $('total-sum').textContent = `${state.cafe + leche + state.jarabe}%`;

        // Tapioca y azúcar por nivel
        ['tapioca', 'azucar'].forEach((id) => {
            const level = getRadio(id);
            $(`liq-${id}`).style.height = `${LEVEL_FILL[id][level]}%`;
            $(`lvl-${id}`).textContent = level;
        });

        syncJarabeVisualColor();

        // Precio en tiempo real
        const { total, lines } = computePrice();
        $('price-breakdown').innerHTML = lines
            .map((l) => `<div class="price-line"><span>${l.label}</span><span>${money(l.amount)}</span></div>`)
            .join('');
        const priceEl = $('dynamic-price');
        priceEl.textContent = money(total);
        if (lastPrice !== null && lastPrice !== total) {
            priceEl.classList.remove('bump');
            void priceEl.offsetWidth;
            priceEl.classList.add('bump');
        }
        lastPrice = total;
    }

    function clearPresetActive() {
        document.querySelectorAll('.preset-chip').forEach((b) => b.classList.remove('active'));
    }

    // Sliders de café y jarabe (pasos de 5%, la leche compensa)
    document.querySelectorAll('.pro-slider').forEach((slider) => {
        slider.addEventListener('input', (e) => {
            const id = e.target.dataset.id;
            state[id] = clamp(snap(parseFloat(e.target.value)), LIMITS[id]);
            clearPresetActive();
            updateUI();
        });
    });

    $('tipo-leche').addEventListener('change', () => { clearPresetActive(); updateUI(); });

    $('tipo-jarabe').addEventListener('change', () => {
        if ($('tipo-jarabe').value === 'sin_sabor') {
            state.jarabe = 0;
        } else if (state.jarabe === 0) {
            state.jarabe = 10;
        }
        clearPresetActive();
        updateUI();
    });

    // Temperatura e hielo
    const iceControl = $('ice-control');
    document.querySelectorAll('input[name="temperatura"]').forEach((radio) => {
        radio.addEventListener('change', () => {
            iceControl.classList.toggle('show', getRadio('temperatura') === 'Fría');
            clearPresetActive();
        });
    });

    // Niveles de tapioca, azúcar y hielo
    ['tapioca', 'azucar', 'hielo'].forEach((name) => {
        document.querySelectorAll(`input[name="${name}"]`).forEach((radio) => {
            radio.addEventListener('change', () => { clearPresetActive(); updateUI(); });
        });
    });

    /* ========================================================
       1.5 RECETAS RÁPIDAS (respetan topes y balance de 100%)
       ======================================================== */
    const PRESETS_PICKUP = {
        mananero:   { cafe: 40, jarabe: 5,  jarabeTipo: 'vainilla',  tapioca: 'Nada',    azucar: 'Normal', temperatura: 'Caliente' },
        matcha:     { cafe: 0,  jarabe: 20, jarabeTipo: 'matcha',    tapioca: 'Regular', azucar: 'Regular', temperatura: 'Fría', hielo: 'Normal' },
        dulce:      { cafe: 20, jarabe: 20, jarabeTipo: 'caramelo',  tapioca: 'Poca',    azucar: 'Mucha',  temperatura: 'Fría', hielo: 'Normal' },
        sin_azucar: { cafe: 35, jarabe: 0,  jarabeTipo: 'sin_sabor', tapioca: 'Nada',    azucar: 'Nada',   temperatura: 'Caliente' }
    };

    function aplicarPresetBebida(clave) {
        const receta = PRESETS_PICKUP[clave];
        if (!receta) return;

        $('tipo-jarabe').value = receta.jarabeTipo;
        state.cafe = clamp(snap(receta.cafe), LIMITS.cafe);
        state.jarabe = receta.jarabeTipo === 'sin_sabor' ? 0 : clamp(snap(receta.jarabe), LIMITS.jarabe);

        setRadio('tapioca', receta.tapioca);
        setRadio('azucar', receta.azucar);
        setRadio('temperatura', receta.temperatura);
        if (receta.hielo) setRadio('hielo', receta.hielo);

        updateUI();
    }

    document.querySelectorAll('.preset-chip').forEach((boton) => {
        boton.addEventListener('click', (e) => {
            e.preventDefault();
            aplicarPresetBebida(boton.dataset.preset);
            clearPresetActive();
            boton.classList.add('active');
        });
    });

    updateUI();

    /* 2. CARRITO: ahora es compartido (js/site.js); aquí solo se envía la receta del laboratorio */

    $('add-custom-to-cart').addEventListener('click', (e) => {
        const spec = getSpec();
        window.PUCCart.add({
            type: 'custom',
            name: 'Bebida personalizada',
            customName: '',
            price: computePrice().total,
            spec,
            detail: describeSpec(spec)
        });

        const btn = e.currentTarget;
        btn.textContent = '¡Receta en carrito!';
        btn.style.background = 'var(--color-primary)';
        btn.style.color = '#fff';
        setTimeout(() => {
            btn.textContent = 'Llevar al Carrito';
            btn.style.background = '';
            btn.style.color = '';
        }, 1500);
    });


});
