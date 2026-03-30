/**
 * @jest-environment jsdom
 */

describe('Testes de Clima - Node.js + Jest', () => {
    let buscarClima;

    beforeEach(() => {
        // 1. Limpa o mock do fetch
        global.fetch = jest.fn();

        // 2. MONTA O DOM (HTML)
        // Isso precisa acontecer ANTES do require para as constantes do api.js funcionarem
        document.body.innerHTML = `
            <input type="text" id="inputCidade">
            <button id="btnBuscar">Buscar</button>
            <div id="resultado" class="oculto">
                <p id="dataHora"></p>
                <h2 id="localizacao"></h2>
                <i id="iconeClima"></i>
                <p id="descricaoClima"></p>
                <p class="temperatura"><span id="valorTemperatura"></span>°C</p>
                <p id="mensagemErro" class="erro"></p>
            </div>
        `;

        // 3. ISOLAMENTO DE MÓDULO
        // Força o api.js a rodar novamente e ler o document.getElementById atual
        jest.isolateModules(() => {
            const api = require('../assets/js/api.js');
            buscarClima = api.buscarClima;
        });
    });

    test('1. Nome de cidade válido retorna dados', async () => {
        const mockGeo = { 
            results: [{ latitude: 0, longitude: 0, name: 'Rio', country: 'Brasil' }] 
        };
        const mockWeather = { 
            current_weather: { temperature: 30, weathercode: 0, is_day: 1 } 
        };

        fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockGeo) })
             .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockWeather) });

        // Selecionamos o input que acabamos de criar no DOM do teste
        const input = document.getElementById('inputCidade');
        input.value = 'Rio';

        await buscarClima();

        expect(document.getElementById('localizacao').textContent).toBe('Rio, Brasil');
        expect(document.getElementById('valorTemperatura').textContent).toBe('30');
    });

    test('2. Nome de cidade inexistente exibe erro', async () => {
        fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ results: [] }) });

        document.getElementById('inputCidade').value = 'CidadeInexistente';
        await buscarClima();

        expect(document.getElementById('mensagemErro').textContent).toBe("Cidade não encontrada. Verifique a ortografia.");
    });

    test('3. Entrada vazia não dispara busca', async () => {
        document.getElementById('inputCidade').value = '';
        await buscarClima();
        expect(fetch).not.toHaveBeenCalled();
    });

    test('4. Falha de rede gera erro tratado', async () => {
        fetch.mockRejectedValueOnce(new Error("Network Error"));
        document.getElementById('inputCidade').value = 'Paris';
        
        await buscarClima();

        expect(document.getElementById('mensagemErro').textContent).toBe("Falha na conexão com o serviço de localização.");
    });
});


// ================================================//
//               CASOS EXTREMOS                   //
// ==============================================//

describe('Testes de Clima - Casos Extremos', () => {
    let buscarClima;

    beforeEach(() => {
        // 1. Limpa o mock do fetch
        global.fetch = jest.fn();

        // 2. MONTA O DOM COMPLETO
        // Importante: Todos os IDs usados no topo do seu api.js DEVEM estar aqui
        document.body.innerHTML = `
            <input type="text" id="inputCidade">
            <button id="btnBuscar">Buscar</button>
            <div id="resultado" class="oculto">
                <p id="dataHora"></p>
                <h2 id="localizacao"></h2>
                <i id="iconeClima"></i>
                <p id="descricaoClima"></p>
                <p class="temperatura"><span id="valorTemperatura"></span>°C</p>
                <p id="mensagemErro" class="erro"></p>
            </div>
        `;

        // 3. ISOLAMENTO DE MÓDULO
        // Força o api.js a ler o DOM acima antes de definir as constantes globais
        jest.isolateModules(() => {
            const api = require('../assets/js/api.js');
            buscarClima = api.buscarClima;
        });
    });

    // --- Limite de requisições excedido ---
    test('1. Deve tratar erro de limite de requisições excedido (Rate Limit)', async () => {
        const mockGeo = { results: [{ latitude: 0, longitude: 0, name: 'Teste', country: 'BR' }] };
        
        fetch
            .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockGeo) })
            .mockResolvedValueOnce({ ok: false, status: 429 });

        document.getElementById('inputCidade').value = 'São Paulo';
        
        await buscarClima();

        const erroMsg = document.getElementById('mensagemErro').textContent;
        expect(erroMsg).toBe("O serviço de clima está indisponível no momento.");
    });

    // --- Conexão de rede lenta/instável ---
    test('2. Deve tratar conexão de rede instável ou lenta', async () => {
        // Simula rejeição imediata (como um timeout ou falta de internet)
        fetch.mockRejectedValueOnce(new Error("Falha na conexão com o serviço de localização."));

        document.getElementById('inputCidade').value = 'Curitiba';
        
        await buscarClima();

        expect(document.getElementById('mensagemErro').textContent).toContain("Falha na conexão");
    });

    // --- Mudança inesperada no formato JSON ---
    test('3. Deve tratar mudança inesperada no formato da resposta JSON', async () => {
        // Simula resposta sem o campo 'results' esperado pelo seu código
        fetch.mockResolvedValueOnce({ 
            ok: true, 
            json: () => Promise.resolve({ estrutura_errada: [] }) 
        });

        document.getElementById('inputCidade').value = 'Fortaleza';
        
        await buscarClima();

        // No seu catch, o erro de "cidade não encontrada" deve ser exibido
        expect(document.getElementById('mensagemErro').textContent).toBe("Cidade não encontrada. Verifique a ortografia.");
    });
});