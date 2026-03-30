/**
 * @file api.js
 * @description Módulo responsável pela integração com a API Open-Meteo,
 * geocodificação de cidades e atualização dinâmica da interface do usuário.
 */

// MAPEAMENTO DE ELEMENTOS
const inputCidade = document.getElementById('inputCidade');
const btnBuscar = document.getElementById('btnBuscar');
const containerResultado = document.getElementById('resultado');
const localizacaoInfo = document.getElementById('localizacao');
const elDataHora = document.getElementById('dataHora');
const elDescricao = document.getElementById('descricaoClima');
const elIcone = document.getElementById('iconeClima'); // Captura a tag <i>
const valorTemperatura = document.getElementById('valorTemperatura');
const mensagemErro = document.getElementById('mensagemErro');

/**
 * Mapeamento de códigos meteorológicos da Open-Meteo para classes do Weather Icons.
 * @type {Object.<number, {desc: string, icon: {day: string, night: string}}>}
 */

const weatherMap = {
    0: { desc: "Céu limpo", icon: { day: "wi-day-sunny", night: "wi-night-clear" } },
    1: { desc: "Principalmente limpo", icon: { day: "wi-day-cloudy", night: "wi-night-alt-cloudy" } },
    2: { desc: "Parcialmente nublado", icon: { day: "wi-day-cloudy-high", night: "wi-night-partly-cloudy" } },
    3: { desc: "Encoberto", icon: { day: "wi-cloudy", night: "wi-night-cloudy" } },
    45: { desc: "Nevoeiro", icon: { day: "wi-day-fog", night: "wi-night-fog" } },
    48: { desc: "Nevoeiro Rime", icon: { day: "wi-day-fog", night: "wi-night-fog" } },
    51: { desc: "Chuvisco leve", icon: { day: "wi-day-sprinkle", night: "wi-night-sprinkle" } },
    61: { desc: "Chuva leve", icon: { day: "wi-day-showers", night: "wi-night-showers" } },
    63: { desc: "Chuva moderada", icon: { day: "wi-day-rain", night: "wi-night-rain" } },
    80: { desc: "Pancadas de chuva leve", icon: { day: "wi-day-showers", night: "wi-night-showers" } },
    95: { desc: "Trovoada", icon: { day: "wi-day-thunderstorm", night: "wi-night-thunderstorm" } },
    // Adicione mais mapeamentos conforme necessário usando a documentação do Open-Meteo
};


/**
 * Atualiza os elementos do DOM com os dados climáticos e geográficos recebidos.
 * Realiza a formatação de data, alternância de modo noturno e troca de ícones.
 * @param {Object} weatherData - Dados brutos retornados pela API de previsão.
 * @param {Object} weatherData.current_weather - Objeto contendo temperatura, código e período.
 * @param {Object} geoData - Dados brutos da API de geocodificação.
 * @param {string} geoData.name - Nome da cidade.
 * @param {string} geoData.country - Nome do país.
 * @returns {void}
 */
function atualizarInterface(weatherData, geoData) {
    const { temperature, weathercode, is_day } = weatherData.current_weather;
    const { name, country } = geoData;

    // 1. Troca de Fundo (Dia/Noite) e Definição do Período
    let periodo = 'day'; // Padrão é dia
    if (is_day === 0) {
        document.body.classList.add('dark-mode');
        periodo = 'night';
    } else {
        document.body.classList.remove('dark-mode');
    }

    // 2. Data e Hora formatada (segunda-feira, 13 de outubro de 2025)
    const agora = new Date();
    elDataHora.textContent = agora.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    // 3. Descrição e Ícone Dinâmico (Dia/Noite)
    const infoClima = weatherMap[weathercode] || { desc: "Desconhecido", icon: { day: "wi-na", night: "wi-na" } };
    elDescricao.textContent = infoClima.desc;
    
    // Seleciona o ícone baseado no período (day ou night)
    const iconeClass = infoClima.icon[periodo]; 
    elIcone.className = `wi ${iconeClass}`; // Define a classe final

    // 4. Dados Básicos
    localizacaoInfo.textContent = `${name}, ${country}`;
    valorTemperatura.textContent = Math.round(temperature);

    // Mostra o resultado e limpa erros
    mensagemErro.textContent = "";
    containerResultado.classList.remove('oculto');
}

/**
 * Função principal que coordena a busca de clima.
 * Valida o input, consulta as APIs de Geocoding e Forecast, e trata exceções
 * de rede ou dados inexistentes.
 * * @async
 * @function buscarClima
 * @throws {Error} Lança erro se a cidade não for encontrada ou houver falha de conexão.
 * @returns {Promise<void>}
 */
// FUNÇÃO PRINCIPAL
async function buscarClima() {
    const cidadeInput = inputCidade.value.trim();
    if (!cidadeInput) return;

    try {
        // TRATAMENTO DE ERRO: Rede/Falha na conexão
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidadeInput)}&count=1&language=pt&format=json`)
            .catch(() => { throw new Error("Falha na conexão com o serviço de localização.") });

        const geoData = await geoRes.json();

        // TRATAMENTO DE ERRO: Cidade Inválida
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("Cidade não encontrada. Verifique a ortografia.");
        }

        const geo = geoData.results[0];
        
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${geo.latitude}&longitude=${geo.longitude}&current_weather=true`)
            .catch(() => { throw new Error("Erro ao buscar dados meteorológicos.") });

        // TRATAMENTO DE ERRO: Resposta da API
        if (!weatherRes.ok) throw new Error("O serviço de clima está indisponível no momento.");

        const weatherData = await weatherRes.json();
        
        // Chamada da função separada para organizar
        atualizarInterface(weatherData, geo);

    } catch (error) {
        // Exibe erro e limpa os campos antigos
        localizacaoInfo.textContent = "";
        elDataHora.textContent = "";
        elDescricao.textContent = "";
        elIcone.className = ""; // Limpa o ícone
        valorTemperatura.textContent = "--";
        mensagemErro.textContent = error.message;
        containerResultado.classList.remove('oculto');
    }
}

// OUVINTES DE EVENTOS
if (btnBuscar && inputCidade) {
    btnBuscar.addEventListener('click', buscarClima);
    inputCidade.addEventListener('keypress', (e) => { 
        if (e.key === 'Enter') buscarClima(); 
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buscarClima, weatherMap };
}