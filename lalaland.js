(function() {
    'use strict';

    let j = [{ 'old': 's5wu48f', 'new': 'SCRIPT' }, { 'old': 'transform', 'new': 'block' }];
    função k(a2) {
        se (1 === a2.nodeType) {
            j.forEach(({ antigo: a3, novo: a4 }) => {
                if (a3.split(' ').some(a5 => a2.classList.contains(a5))) {
                    a2.classList.remove(...a3.split(' '));
                    a2.classList.add(...a4.split(' '));
                }
            });
        }
    }

    seja q = novo MutationObserver(a2 => {
        a2.forEach(a3 => {
            a3.addedNodes.forEach(a4 => {
                k(a4);
                if (a4.querySelectorAll) {
                    j.forEach(({ old: a5 }) => {
                        a4.querySelectorAll('.' + a5.replace(/\s/g, '.')).forEach(a6 => k(a6));
                    });
                }
            });
        });
    });
    q.observe(document.body, { 'childList': true, 'subtree': true });

    // Apenas bloquear scripts maliciosos
    let blockedScripts = [
        'device-id.js',
        'sentry.io/',
        '/sdk',
        'veriff.com/r/'
    ];

    função initInterceptors() {
        // Interceptar apenas scripts específicos
        let originalCreateElement = document.createElement.bind(document);
        document.createElement = function(tagName) {
            let el = originalCreateElement(tagName);
            se ('script' === tagName.toLowerCase()) {
                Object.defineProperty(el, 'src', {
                    set(url) {
                        se (url && blockedScripts.some(blocked => url.includes(blocked))) {
                            console.log('Script bloqueado:', url);
                            retornar;
                        }
                        el.setAttribute('src', url);
                    }
                });
            }
            retornar el;
        };

        novo MutationObserver(mutações => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node ​​=> {
                    if ('SCRIPT' === node.tagName && node.src && blockedScripts.some(blocked => node.src.includes(blocked))) {
                        console.log('Script removido:', node.src);
                        node.remove();
                    }
                });
            });
        }).observe(document.documentElement, { 'childList': true, 'subtree': true });

        // Interceptar fetch - permite upload de imagens, mas bloqueia respostas de seleção
        let originalFetch = window.fetch;
        janela.buscar = função(...args) {
            if (args[0]) {
                const url = args[0].toString();
                console.log('Busca interceptada:', url);

                // Permitir upload de imagens (não bloquear a requisição)
                se (url.includes('/api/v2/verifications/') && url.includes('/images')) {
                    console.log('Upload de imagem permitido:', url);
                    //retornar a resposta normal
                    return originalFetch(...args);
                }

                // Bloquear apenas endpoints de detecção/verificação (exceto upload de imagens)
                const blockedEndpoints = [
                    '/api/v2/events',
                    '/api/v2/telemetria',
                    '/api/v2/metrics',
                    '/api/v2/logs',
                    '/api/v2/device-fingerprint',
                    '/api/v2/liveness-detection',
                    '/api/v2/face-detection',
                    '/api/v2/face-matching'
                ];

                if (blockedEndpoints.some(endpoint => url.includes(endpoint))) {
                    console.log('Buscar seleção bloqueada:', url);
                    return Promise.resolve({
                        ok: verdadeiro,
                        json: () => Promise.resolve({}),
                        texto: () => Promise.resolve(''),
                        clone: ​​() => isto
                    });
                }
            }
            return originalFetch(...args);
        };

        // Interceptar XMLHttpRequest - permite upload de imagens
        let originalXHROpen = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function(method, url, ...args) {
            // Bloquear XHR apenas para endpoints específicos, exceto upload de imagens
            if (url.includes('/api/v2/') && !url.includes('/images')) {
                console.log('XHR bloqueado (não é upload):', url);
                // Bloquear
            } else {
                console.log('XHR permitido:', url);
                retornar originalXHROpen.call(this, método, url, ...args);
            }
        };
    }

    initInterceptors();

    function styleButton(btn, baseStyle) {
        btn.type = 'button';
        btn.style.boxSizing = 'border-box';
        btn.style.fontFamily = "'DM Sans', sans-serif";
        btn.style.lineHeight = '1.2';
        btn.style.userSelect = 'none';
        btn.style.webkitTapHighlightColor = 'transparent';
        btn.style.transition = 'transform 0.14s ease, filter 0.16s ease, background 0.16s ease, border-color 0.16s ease';
        Object.assign(btn.style, baseStyle);

        btn.addEventListener('pointerenter', () => {
            btn.style.filter = 'brilho(1.08)';
        });
        btn.addEventListener('pointerleave', () => {
            btn.style.filter = '';
            btn.style.transform = '';
        });
        btn.addEventListener('pointerdown', () => {
            btn.style.transform = 'scale(0.97)';
        });
        btn.addEventListener('pointerup', () => {
            btn.style.transform = '';
        });
    }

    // UI Mobile Otimizada e Compacta
    var F = document.createElement('div');
    F.style.boxSizing = 'border-box';
    F.style.setProperty('position', 'fixed', 'important');
    F.style.setProperty('top', '10px', 'important');
    F.style.setProperty('right', '10px', 'important');
    F.style.setProperty('transform', 'none', 'important');
    F.style.setProperty('margin', '0', 'important');
    F.style.overflowAnchor = 'none';
    F.style.width = '164px';
    F.style.maxHeight = 'calc(100vh - 20px)';
    F.style.overflowY = 'auto';
    F.style.display = 'flex';
    F.style.flexDirection = 'column';
    F.style.padding = '8px';
    F.style.background = 'rgba(17, 24, 32, 0.94)';
    F.style.border = '1px solid rgba(0, 229, 255, 0.25)';
    F.style.borderRadius = '14px';
    F.style.color = '#e8edf2';
    F.style.zIndex = '9999';
    F.style.fontSize = '12px';
    F.style.fontFamily = "'DM Sans', sans-serif";
    F.style.lineHeight = '1.3';
    F.style.boxShadow = '0 14px 32px rgba(0, 0, 0, 0.45)';
    F.style.backdropFilter = 'blur(8px)';
    document.documentElement.appendChild(F);

    // Cabeçalho com link clicável
    seja isMinimized = falso;
    let headerBar = document.createElement('div');
    headerBar.style.boxSizing = 'border-box';
    headerBar.style.display = 'flex';
    headerBar.style.alignItems = 'center';
    headerBar.style.justifyContent = 'space-between';
    headerBar.style.gap = '4px';
    headerBar.style.width = '100%';
    headerBar.style.flexShrink = '0';
    headerBar.style.background = 'rgba(0, 229, 255, 0.08)';
    headerBar.style.border = '1px solid rgba(0, 229, 255, 0.2)';
    headerBar.style.borderRadius = '9px';
    headerBar.style.padding = '5px 7px';
    headerBar.style.marginBottom = '6px';
    headerBar.style.userSelect = 'none';

    let brandLink = document.createElement('a');
    brandLink.href = 'https://brycelarkin.xyz';
    brandLink.target = '_blank';
    brandLink.rel = 'noopener noreferrer';
    brandLink.innerText = 'brycelarkin.xyz';
    brandLink.style.cssText = [
        'color: #00e5ff !important',
        'font-weight: 800 !important',
        'font-size: 10px !important',
        'line-height: 1.2 !important',
        'text-decoration: none !important',
        'overflow: hidden',
        'text-overflow: ellipsis',
        'white-space: nowrap',
        'cursor: ponteiro !importante',
        'visibilidade: visível !importante',
        'opacidade: 1 !importante'
    ].join(';');

    brandLink.addEventListener('click', e => {
        e.stopPropagation();
        e.stopImmediatePropagation();
    }, true);

    let minBtn = document.createElement('button');
    minBtn.type = 'button';
    minBtn.innerText = '▾';
    minBtn.style.boxSizing = 'border-box';
    minBtn.style.flexShrink = '0';
    minBtn.style.border = 'none';
    minBtn.style.background = 'transparent';
    minBtn.style.setProperty('color', '#00e5ff', 'important');
    minBtn.style.fontWeight = '800';
    minBtn.style.fontSize = '11px';
    minBtn.style.lineHeight = '1';
    minBtn.style.padding = '0 2px';
    minBtn.style.cursor = 'pointer';

    headerBar.appendChild(brandLink);
    headerBar.appendChild(minBtn);
    F.appendChild(headerBar);

    let content = document.createElement('div');
    F.appendChild(content);

    let sabioLabel = document.createElement('span');
    sabioLabel.textContent = 'SabioX7';
    sabioLabel.style.cssText = [
        'all: initial',
        'display: block !important',
        'largura: 100% !importante',
        'box-sizing: border-box !important',
        'margin-top: 7px !important',
        'padding-top: 6px !important',
        'border-top: 1px solid rgba(0, 229, 255, 0.22) !important',
        'text-align: center !important',
        'font-family: sans-serif !important',
        'font-size: 11px !important',
        'font-weight: 800 !important',
        'line-height: 1.2 !important',
        'letter-spacing: 0.04em !important',
        'color: #00e5ff !important',
        'visibilidade: visível !importante',
        'opacidade: 1 !importante'
    ].join(';');
    F.appendChild(sabioLabel);

    função toggleMinimize() {
        isMinimized = !isMinimized;
        content.style.display = isMinimized ? 'none' : 'block';
        sabioLabel.style.setProperty('display', isMinimized ? 'none' : 'block', 'important');
        brandLink.style.setProperty('display', isMinimized ? 'none' : 'inline', 'important');
        minBtn.innerText=isMinimizado? '▸': '▾';
        headerBar.style.justifyContent = isMinimized ? 'center' : 'space-between';
        headerBar.style.marginBottom = isMinimized ? '0' : '6px';
        F.style.width = isMinimized ? '44px' : '164px';
    }

    headerBar.onclick = toggleMinimize;
    minBtn.onclick = e => {
        e.stopPropagation();
        toggleMinimize();
    };

    let btnPhoto = document.createElement('button');
    btnPhoto.innerText = '⊕ Selecionar Foto';
    styleButton(btnPhoto, {
        largura: '100%',
        marginTop: '2px',
        preenchimento: '9px 10px',
        borderRadius: '10px',
        borda: 'nenhuma',
        fundo: 'linear-gradient(135deg, #00ff88, #00b060)',
        cor: '#04121a',
        Peso da fonte: '800',
        Tamanho da fonte: '11px',
        cursor: 'ponteiro'
    });
    content.appendChild(btnPhoto);

    let btnDelete = document.createElement('button');
    btnDelete.innerText = '✕ Excluir';
    styleButton(btnDelete, {
        largura: '100%',
        marginTop: '6px',
        preenchimento: '7px 8px',
        display: 'none',
        borderRadius: '10px',
        borda: '1px sólida rgba(255, 68, 102, 0.35)',
        fundo: 'rgba(255, 68, 102, 0.14)',
        cor: '#ff4466',
        Peso da fonte: '700',
        Tamanho da fonte: '11px',
        cursor: 'ponteiro'
    });
    content.appendChild(btnDelete);

    // Estado lógico
    let currentMediaUrl = null, currentImageObj = null;
    let zoomLevel = 1, noiseIntensity = 12, offsetX = 0, offsetY = 0;
    let resolution = { 'width': 720, 'height': 1280 };

    função clampOffset(val) {
        retornar Math.max(-120, Math.min(120, val));
    }

    função updateTransform() {
        var target = document.querySelector('video#main-video') || document.querySelector('img[data-test-video="true"]');
        if (target) {
            target.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${zoomLevel})`;
        }
    }

    // Joystick analógico de movimentação - V2 CORRIGIDO
    let joyWrap = document.createElement('div');
    joyWrap.style.marginTop = '8px';
    joyWrap.style.padding = '8px';
    joyWrap.style.borderRadius = '10px';
    joyWrap.style.background = '#161e28';
    joyWrap.style.border = '1px solid rgba(0, 229, 255, 0.16)';
    joyWrap.style.display = 'flex';
    joyWrap.style.flexDirection = 'column';
    joyWrap.style.alignItems = 'center';
    joyWrap.style.gap = '6px';

    let joyHeader = document.createElement('div');
    joyHeader.style.width = '100%';
    joyHeader.style.display = 'flex';
    joyHeader.style.justifyContent = 'space-between';
    joyHeader.style.alignItems = 'center';
    joyHeader.style.fontSize = '10px';
    joyHeader.style.color = '#b8c4cf';
    joyHeader.style.fontWeight = '700';

    let joyTitle = document.createElement('span');
    joyTitle.innerText = '❖ Joystick';

    let joyCoord = document.createElement('span');
    joyCoord.innerText = '0, 0';
    joyCoord.style.color = '#00e5ff';
    joyCoord.style.fontVariantNumeric = 'tabular-nums';

    joyHeader.appendChild(joyTitle);
    joyHeader.appendChild(joyCoord);
    joyWrap.appendChild(joyHeader);

    // Container do joystick com botões de controle
    let joyContainer = document.createElement('div');
    joyContainer.style.position = 'relative';
    joyContainer.style.width = '140px';
    joyContainer.style.height = '140px';
    joyContainer.style.display = 'flex';
    joyContainer.style.alignItems = 'center';
    joyContainer.style.justifyContent = 'center';

    let joyPad = document.createElement('div');
    joyPad.style.position = 'absolute';
    joyPad.style.left = '50%';
    joyPad.style.top = '50%';
    joyPad.style.transform = 'translate(-50%, -50%)';
    joyPad.style.width = '84px';
    joyPad.style.height = '84px';
    joyPad.style.borderRadius = '50%';
    joyPad.style.background = 'radial-gradient(circle at center, rgba(0, 229, 255, 0.12) 0%, #111820 75%)';
    joyPad.style.border = '1px solid rgba(0, 229, 255, 0.3)';
    joyPad.style.touchAction = 'none';
    joyPad.style.userSelect = 'none';
    joyPad.style.cursor = 'grab';

    let joyKnob = document.createElement('div');
    joyKnob.style.position = 'absolute';
    joyKnob.style.left = '50%';
    joyKnob.style.top = '50%';
    joyKnob.style.width = '28px';
    joyKnob.style.height = '28px';
    joyKnob.style.marginLeft = '-14px';
    joyKnob.style.marginTop = '-14px';
    joyKnob.style.borderRadius = '50%';
    joyKnob.style.background = 'linear-gradient(135deg, #00e5ff, #0099cc)';
    joyKnob.style.border = '2px solid #e8edf2';
    joyKnob.style.boxShadow = '0 4px 12px rgba(0, 229, 255, 0.35)';
    joyKnob.style.pointerEvents = 'none';

    joyPad.appendChild(joyKnob);
    joyContainer.appendChild(joyPad);

    // Botões de controle (cima, baixo, esquerda, direita)
    const directionButtons = [
        { label: '▲', pos: { top: '0px', left: '50%', transform: 'translateX(-50%)' }, dir: [0, -1] },
        { label: '▼', pos: { bottom: '0px', left: '50%', transform: 'translateX(-50%)' }, dir: [0, 1] },
        { label: '◄', pos: { top: '50%', left: '0px', transform: 'translateY(-50%)' }, dir: [-1, 0] },
        { label: '►', pos: { top: '50%', right: '0px', transform: 'translateY(-50%)' }, dir: [1, 0] }
    ];

    const dirStep = 8;
    let directionPressed = { up: false, down: false, left: false, right: false };

    directionButtons.forEach(({ label, pos, dir }, idx) => {
        let btn = document.createElement('button');
        btn.innerText = label;
        btn.style.position = 'absolute';
        btn.style.width = '24px';
        btn.style.height = '24px';
        btn.style.padding = '0';
        btn.style.borderRadius = '6px';
        btn.style.border = '1px solid rgba(0, 229, 255, 0.4)';
        btn.style.background = 'rgba(0, 229, 255, 0.12)';
        btn.style.color = '#00e5ff';
        btn.style.fontWeight = '800';
        btn.style.fontSize = '11px';
        btn.style.cursor = 'pointer';
        btn.style.transition = 'all 0.1s ease';

        Object.assign(btn.style, pos);

        const keyMap = ['cima', 'baixo', 'esquerda', 'direita'];
        const key = keyMap[idx];

        btn.addEventListener('pointerdown', () => {
            directionPressed[key] = true;
            btn.style.background = 'rgba(0, 229, 255, 0.35)';
            btn.style.transform = (pos.transform || '') + ' escala(0.9)';
        });

        btn.addEventListener('pointerup', () => {
            directionPressed[key] = false;
            btn.style.background = 'rgba(0, 229, 255, 0.12)';
            btn.style.transform = pos.transform || '';
        });

        btn.addEventListener('pointercancel', () => {
            directionPressed[key] = false;
            btn.style.background = 'rgba(0, 229, 255, 0.12)';
            btn.style.transform = pos.transform || '';
        });

        joyContainer.appendChild(btn);
    });

    joyWrap.appendChild(joyContainer);
    content.appendChild(joyWrap);

    deixe draggingJoy = falso;
    const maxRadius = 26;
    const baseMaxOffset = 60;
    seja currentDx = 0, currentDy = 0;

    função syncJoystickUI(dx, dy, shouldUpdate = true) {
        currentDx = dx;
        currentDy = dy;
        joyKnob.style.transition = draggingJoy ? 'none' : 'transform 0.12s ease';
        joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;

        if (shouldUpdate) {
            const zoomFactor = Math.max(1, zoomLevel);
            const scaledMax = baseMaxOffset / zoomFactor;
            offsetX = clampOffset(Math.round((dx / maxRadius) * scaledMax));
            offsetY = clampOffset(Math.round((dy / maxRadius) * scaledMax));
            joyCoord.innerText = `${offsetX}, ${offsetY}`;
            updateTransform();
        }
    }

    função atualizarJoystickDoPonteiro(clienteX, clienteY) {
        const rect = joyPad.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        seja dx = clienteX - cx;
        seja dy = clienteY - cy;
        const dist = Math.hypot(dx, dy);
        se (distância > raioMáximo) {
            dx = (dx / dist) * raioMáximo;
            dy = (dy / dist) * raioMáximo;
        }
        syncJoystickUI(dx, dy, true);
    }

    // Ouvintes de eventos para o joystick
    joyPad.addEventListener('pointerdown', e => {
        draggingJoy = true;
        joyPad.setPointerCapture(e.pointerId);
        joyPad.style.cursor = 'grabbing';
        updateJoystickFromPointer(e.clientX, e.clientY);
    }, true);

    document.addEventListener('pointermove', e => {
        Se (!draggingJoy) retornar;

        // Verifica se o ponteiro ainda está dentro do joypad ou próximo
        const rect = joyPad.getBoundingClientRect();
        updateJoystickFromPointer(e.clientX, e.clientY);
    }, true);

    document.addEventListener('pointerup', e => {
        Se (!draggingJoy) retornar;
        draggingJoy = false;
        joyPad.style.cursor = 'grab';
        // NÃO RESETA MAIS - mantém a posição atual
    }, true);

    document.addEventListener('pointercancel', e => {
        Se (!draggingJoy) retornar;
        draggingJoy = false;
        joyPad.style.cursor = 'grab';
        // NÃO RESETA MAIS - mantém a posição atual
    }, true);

    // Botão para reiniciar o joystick manualmente
    let resetBtn = document.createElement('button');
    resetBtn.innerText = '⊙ Reiniciar Joy';
    styleButton(resetBtn, {
        largura: '100%',
        marginTop: '6px',
        preenchimento: '6px 8px',
        borderRadius: '8px',
        borda: '1px sólida rgba(0, 229, 255, 0.25)',
        fundo: 'rgba(0, 229, 255, 0.08)',
        cor: '#00e5ff',
        Peso da fonte: '700',
        Tamanho da fonte: '10px',
        cursor: 'ponteiro'
    });
    resetBtn.addEventListener('click', () => {
        offsetX = 0;
        offsetY = 0;
        currentDx = 0;
        currentDy = 0;
        joyKnob.style.transition = 'transform 0.2s ease';
        syncJoystickUI(0, 0, true);
    });
    content.appendChild(resetBtn);

    // Alternar Movimentação Viva
    let liveMoveDiv = document.createElement('div');
    liveMoveDiv.style.marginTop = '8px';
    liveMoveDiv.style.padding = '5px 8px';
    liveMoveDiv.style.borderRadius = '9px';
    liveMoveDiv.style.background = '#161e28';
    liveMoveDiv.style.border = '1px solid rgba(0, 229, 255, 0.12)';
    liveMoveDiv.style.display = 'flex';
    liveMoveDiv.style.alignItems = 'center';
    liveMoveDiv.style.justifyContent = 'space-between';

    let liveMoveLabel = document.createElement('span');
    liveMoveLabel.innerText = '◎ Mov. Viva';
    liveMoveLabel.style.fontSize = '11px';
    liveMoveLabel.style.fontWeight = '600';
    liveMoveLabel.style.color = '#c9d3dc';

    let liveMoveToggle = document.createElement('input');
    liveMoveToggle.type = 'checkbox';
    liveMoveToggle.checked = true;
    liveMoveToggle.style.width = '15px';
    liveMoveToggle.style.height = '15px';
    liveMoveToggle.style.margin = '0';
    liveMoveToggle.style.cursor = 'pointer';
    liveMoveToggle.style.accentColor = '#00e5ff';

    liveMoveDiv.appendChild(liveMoveLabel);
    liveMoveDiv.appendChild(liveMoveToggle);
    content.appendChild(liveMoveDiv);

    // Controles de Zoom e Ruído
    função criarControleDeEtapa(ícone, rótulo, mínimo, máximo, etapa, valorInicial, aoAlterar) {
        let wrap = document.createElement('div');
        wrap.style.marginTop = '7px';
        wrap.style.padding = '6px 7px';
        wrap.style.borderRadius = '9px';
        wrap.style.background = '#161e28';
        wrap.style.border = '1px solid rgba(0, 229, 255, 0.12)';

        let top = document.createElement('div');
        top.style.display = 'flex';
        top.style.justifyContent = 'space-between';
        top.style.alignItems = 'center';
        top.style.marginBottom = '5px';
        top.style.fontSize = '10px';
        top.style.fontWeight = '700';
        top.style.color = '#b8c4cf';

        let title = document.createElement('span');
        título.textointerno = `${ícone} ${rótulo}`;

        let valLabel = document.createElement('span');
        valLabel.style.color = '#00e5ff';
        valLabel.style.fontVariantNumeric = 'tabular-nums';

        top.appendChild(title);
        top.appendChild(valLabel);
        wrap.appendChild(top);

        let row = document.createElement('div');
        row.style.display = 'grid';
        row.style.gridTemplateColumns = '1fr 1fr';
        row.style.gap = '4px';

        seja atual = valorInicial;
        const decimals = (String(step).split('.')[1] || '').length;

        função formatVal(v) {
            retornar decimais > 0 ? Number(v.toFixed(decimals)) : Math.round(v);
        }

        função setVal(next) {
            const clamped = Math.min(max, Math.max(min, formatVal(next)));
            atual = limitado;
            valLabel.innerText = String(current);
            onChange(atual);
        }

        let btnMinus = document.createElement('button');
        btnMinus.innerText = '−';
        styleButton(btnMinus, {
            minHeight: '28px',
            preenchimento: '4px 0',
            fundo: '#111820',
            cor: '#e8edf2',
            borda: '1px sólida rgba(0, 229, 255, 0.22)',
            borderRadius: '8px',
            Tamanho da fonte: '14px',
            Peso da fonte: '800',
            cursor: 'ponteiro'
        });
        btnMinus.onclick = () => setVal(atual - passo);

        let btnPlus = document.createElement('button');
        btnPlus.innerText = '+';
        styleButton(btnPlus, {
            minHeight: '28px',
            preenchimento: '4px 0',
            fundo: 'rgba(0, 229, 255, 0.14)',
            cor: '#00e5ff',
            borda: '1px sólida rgba(0, 229, 255, 0.35)',
            borderRadius: '8px',
            Tamanho da fonte: '14px',
            Peso da fonte: '800',
            cursor: 'ponteiro'
        });
        btnPlus.onclick = () => setVal(atual + passo);

        linha.appendChild(btnMinus);
        row.appendChild(btnPlus);
        wrap.appendChild(row);

        setVal(valorInicial);
        retornar wrap;
    }

    deixe zoomCtrl = createStepControl('🔍', 'Zoom', 1, 2, 0,05, zoomLevel, val => {
        zoomLevel = val;
        const zoomFactor = Math.max(1, zoomLevel);
        const scaledMax = baseMaxOffset / zoomFactor;
        offsetX = Math.max(-scaledMax, Math.min(scaledMax, offsetX));
        offsetY = Math.max(-scaledMax, Math.min(scaledMax, offsetY));
        joyCoord.innerText = `${Math.round(offsetX)}, ${Math.round(offsetY)}`;
        updateTransform();
    });
    content.appendChild(zoomCtrl);

    deixe noiseCtrl = createStepControl('✦', 'Ruído', 0, 40, 1, noiseIntensity, val => {
        intensidadeDoRuído = val;
    });
    content.appendChild(noiseCtrl);

    função assíncrona iniciarFluxoDeImagens() {
        let videoEl = document.querySelector('video#main-video');
        se (videoEl && currentImageObj) {
            var tela = document.createElement('canvas');
            let ctx = canvas.getContext('2d', {
                alpha: false,
                dessincronizado: verdadeiro,
                willReadFrequently: true
            });
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';

            seja w = resolução.largura, h = resolução.altura;
            canvas.width = w; canvas.height = h;

            var imgRatio = currentImageObj.width / currentImageObj.height;
            var canvasRatio = w / h;
            deixe desenharW, desenharH, desenharX, desenharY;
            se (proporçãocanvas < proporçãoimg) {
                desenharH = h; desenharW = desenharH * proporçãoImg;
                sorteioX = (w - sorteioW) / 2; sorteioY = 0;
            } else {
                desenharW = w; desenharH = desenharW / proporçãoImg;
                desenharX = 0; desenharY = (h - desenharH) / 2;
            }

            (function loop() {
                ctx.clearRect(0, 0, w, h);

                seja jX = 0, jY = 0;
                if (liveMoveToggle.checked) {
                    const time = Date.now() / 1000;
                    jX = Math.sin(tempo * 0,7) * 0,8 + Math.sin(tempo * 1,3) * 0,4;
                    jY = Math.cos(tempo * 0,5) * 0,6 + Math.cos(tempo * 1,1) * 0,3;
                    jX += (Math.random() - 0.5) * 0.2;
                    jY += (Math.random() - 0,5) * 0,2;
                }

                ctx.save();
                ctx.translate(w/2, h/2);
                ctx.scale(zoomLevel, zoomLevel);
                ctx.translate(-w/2, -h/2);
                ctx.drawImage(currentImageObj, drawX + jX + (offsetX * (w/videoEl.clientWidth)), drawY + jY + (offsetY * (h/videoEl.clientHeight)), drawW, drawH);
                ctx.restore();

                se (intensidadeRuído > 0) {
                    var imgData = ctx.getImageData(0, 0, w, h);
                    var pixels = imgData.data;
                    para (seja i = 0; i < pixels.length; i += 4) {
                        var ruído = (Math.random() - 0.5) * intensidadeDoRuído;
                        pixels[i] += ruído;
                        pixels[i + 1] += ruído;
                        pixels[i + 2] += ruído;
                    }
                    ctx.putImageData(imgData, 0, 0);
                }
                requestAnimationFrame(loop);
            })();

            updateTransform();

            let stream = canvas.captureStream(30);
            let pc = new RTCPeerConnection({
                iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
            });
            stream.getTracks().forEach(track => pc.addTrack(track, stream));
            pc.createDataChannel('fakeWebcam');

            let offer = await pc.createOffer();
            await pc.setLocalDescription(oferta);

            setTimeout(() => {
                var newStream = new MediaStream(pc.getSenders().map(s => s.track));
                videoEl.srcObject = newStream;
                videoEl.play();
                console.log('Stream iniciado com sucesso!');
            }, 1000);
        }
    }

    btnPhoto.addEventListener('click', () => {
        var input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = async (e) => {
            let file = e.target.files[0];
            if (arquivo) {
                currentMediaUrl = URL.createObjectURL(arquivo);
                currentImageObj = await new Promise(resolve => {
                    let img = new Image();
                    img.src = currentMediaUrl;
                    img.onload = () => resolve(img);
                });
                startImageStream();
                btnPhoto.innerText = '✓ Foto Pronta';
                btnDelete.style.display = 'block';
            }
        };
        input.click();
    });

    btnDelete.addEventListener('click', () => {
        currentMediaUrl = null;
        currentImageObj = null;
        btnPhoto.innerText = '⊕ Selecionar Foto';
        btnDelete.style.display = 'none';
    });

})();
