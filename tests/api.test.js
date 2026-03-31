/**
 * @jest-environment jsdom
 */

describe('Testes de Clima Pro - Integração de Interface', () => {
    let api;

    beforeEach(() => {
        // 1. Limpa o mock do fetch
        global.fetch = jest.fn();

        // 2. MONTA O DOM FIEL AO INDEX.HTML
        // Precisamos de todos os IDs que o api.js mapeia no objeto 'elementos'
        document.body.innerHTML = `
            <div id="containerBusca">
                <input type="text" id="inputCidade">
                <button id="btnBuscar">Buscar</button>
                <p id="mensagemErro" class="oculto"></p>
            </div>
            <div id="containerResultado" class="oculto">
                <h2 id="nomeCidade"></h2>
                <p id="dataHoje"></p>
                <p id="descricaoHoje"></p>
                <i id="iconePrincipal"></i>
                <span id="tempAtual"></span>
                <span id="tempMaxDia"></span>
                <div id="listaPrevisao"></div>
                <button id="btnVoltar"></button>
            </div>
            <button id="btnInfo"></button>
            <aside id="painelLateral" class="fechado"></aside>
            <button id="btnFecharLateral"></button>
        `;

        // 3. ISOLAMENTO E CARREGAMENTO DO MÓDULO
        jest.isolateModules(() => {
            // Importante: api.js roda imediatamente e captura os elementos acima
            api = require('../assets/js/api.js'); 
        });
    });

    test('1. Deve renderizar dados corretamente para cidade válida', async () => {
        const mockGeo = { 
            results: [{ latitude: -23.5, longitude: -46.6, name: 'São Paulo', country: 'Brasil' }] 
        };
        const mockWeather = { 
            current_weather: { temperature: 25, weathercode: 0, is_day: 1 },
            daily: {
                time: ["2026-03-31", "2026-04-01", "2026-04-02", "2026-04-03", "2026-04-04", "2026-04-05"],
                weathercode: [0, 0, 0, 0, 0, 0],
                temperature_2m_max: [25, 26, 27, 28, 29, 30],
                temperature_2m_min: [18, 19, 20, 21, 22, 23]
            }
        };

        fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockGeo) })
             .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockWeather) });

        const input = document.getElementById('inputCidade');
        input.value = 'São Paulo';

        // Dispara a função principal
        await api.buscarDadosClima(); 

        // Verificações de UI
        expect(document.getElementById('nomeCidade').textContent).toBe('São Paulo, Brasil');
        expect(document.getElementById('tempAtual').textContent).toBe('25');
        expect(document.getElementById('containerResultado').classList.contains('oculto')).toBe(false);
        
        // Verifica se a lista de 5 dias foi criada (createElement)
        const cards = document.querySelectorAll('.card-dia');
        expect(cards.length).toBe(5);
    });

    test('2. Deve exibir erro para cidade não encontrada', async () => {
        fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ results: null }) });

        document.getElementById('inputCidade').value = 'CidadeInexistente';
        await api.buscarDadosClima();

        const erro = document.getElementById('mensagemErro');
        expect(erro.textContent).toBe("Cidade não encontrada. Verifique a ortografia.");
        expect(erro.classList.contains('oculto')).toBe(false);
    });

    test('3. Não deve disparar busca se o input estiver vazio', async () => {
        document.getElementById('inputCidade').value = '   ';
        await api.buscarDadosClima();
        expect(fetch).not.toHaveBeenCalled();
    });

    test('4. Deve alternar para modo escuro se is_day for 0', async () => {
        const mockGeo = { results: [{ latitude: 0, longitude: 0, name: 'Londres', country: 'UK' }] };
        const mockWeather = { 
            current_weather: { temperature: 10, weathercode: 3, is_day: 0 }, // Noite
            daily: { time: Array(6).fill("2026-01-01"), weathercode: Array(6).fill(0), temperature_2m_max: Array(6).fill(10), temperature_2m_min: Array(6).fill(5) }
        };

        fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockGeo) })
             .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockWeather) });

        document.getElementById('inputCidade').value = 'Londres';
        await api.buscarDadosClima();

        expect(document.body.classList.contains('dark-mode')).toBe(true);
    });
});

describe('Testes de UI - Painel Lateral', () => {
    test('Deve abrir e fechar o painel lateral', () => {
        require('../assets/js/api.js');
        
        const btnInfo = document.getElementById('btnInfo');
        const painel = document.getElementById('painelLateral');
        const btnFechar = document.getElementById('btnFecharLateral');

        // Simula clique para abrir
        btnInfo.click();
        expect(painel.classList.contains('fechado')).toBe(false);

        // Simula clique para fechar
        btnFechar.click();
        expect(painel.classList.contains('fechado')).toBe(true);
    });
});