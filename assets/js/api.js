/**
 * @file api.js
 * @description Lógica de interface e consumo de API com manipulação segura do DOM.
 */

const elementos = {
    busca: document.getElementById('containerBusca'),
    resultado: document.getElementById('containerResultado'),
    input: document.getElementById('inputCidade'),
    btnBuscar: document.getElementById('btnBuscar'),
    btnVoltar: document.getElementById('btnVoltar'),
    cidade: document.getElementById('nomeCidade'),
    data: document.getElementById('dataHoje'),
    desc: document.getElementById('descricaoHoje'),
    icone: document.getElementById('iconePrincipal'),
    temp: document.getElementById('tempAtual'),
    tempMax: document.getElementById('tempMaxDia'),
    erro: document.getElementById('mensagemErro'),
    lista: document.getElementById('listaPrevisao'),
};

const elementosLateral = {
    btnInfo: document.getElementById('btnInfo'),
    painel: document.getElementById('painelLateral'),
    btnFechar: document.getElementById('btnFecharLateral')
};

const TRADUCAO_CLIMA = {
    0: { label: "Céu limpo", icon: "wi-day-sunny", night: "wi-night-clear" },
    1: { label: "Principalmente limpo", icon: "wi-day-cloudy", night: "wi-night-alt-cloudy" },
    2: { label: "Parcialmente nublado", icon: "wi-day-cloudy-high", night: "wi-night-partly-cloudy" },
    3: { label: "Nublado", icon: "wi-cloudy", night: "wi-night-cloudy" },
    45: { label: "Nevoeiro", icon: "wi-day-fog", night: "wi-night-fog" },
    48: { label: "Nevoeiro com geada", icon: "wi-day-fog", night: "wi-night-fog" },
    51: { label: "Chuvisco leve", icon: "wi-day-sprinkle", night: "wi-night-sprinkle" },
    61: { label: "Chuva leve", icon: "wi-day-showers", night: "wi-night-showers" },
    63: { label: "Chuva moderada", icon: "wi-day-rain", night: "wi-night-rain" },
    65: { label: "Chuva forte", icon: "wi-rain", night: "wi-night-rain" },
    71: { label: "Neve leve", icon: "wi-day-snow", night: "wi-night-snow" },
    80: { label: "Pancadas de chuva", icon: "wi-day-showers", night: "wi-night-showers" },
    95: { label: "Tempestade", icon: "wi-day-thunderstorm", night: "wi-night-thunderstorm" },
    96: { label: "Tempestade com granizo", icon: "wi-day-sleet", night: "wi-night-sleet" }
};

/**
 * Alterna a exibição entre a tela de busca e a tela de resultado.
 */

function alternarTelas(ativo) {
    if (ativo) {
        elementos.busca.classList.add('oculto');
        elementos.resultado.classList.remove('oculto');
        // Garante que o usuário veja o topo do resultado na transição
        elementos.resultado.scrollTop = 0; 
    } else {
        elementos.busca.classList.remove('oculto');
        elementos.resultado.classList.add('oculto');
        elementos.input.value = "";
    }
}

/**
 * Cria os elementos da lista de previsão diária de forma segura.
 */
function renderizarDias(daily) {
    elementos.lista.innerHTML = ""; // Limpa a lista antes de renderizar

    for (let i = 1; i <= 5; i++) {
        const dataObj = new Date(daily.time[i] + "T00:00:00");
        const diaSemana = dataObj.toLocaleDateString('pt-BR', { weekday: 'long' });
        const dataFormatada = dataObj.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
        const climaInfo = TRADUCAO_CLIMA[daily.weathercode[i]] || { label: "Nublado", icon: "wi-cloudy" };

        // 1. Criar o Card Principal
        const card = document.createElement('div');
        card.className = 'card-dia';

        // 2. Coluna de Data
        const colunaData = document.createElement('div');
        colunaData.className = 'dia-coluna';
        
        const spanNomeDia = document.createElement('span');
        spanNomeDia.className = 'nome-dia';
        spanNomeDia.textContent = diaSemana;

        const spanDataDia = document.createElement('span');
        spanDataDia.className = 'data-dia';
        spanDataDia.textContent = dataFormatada;

        colunaData.append(spanNomeDia, spanDataDia);

        // 3. Coluna de Clima (Ícone e Descrição)
        const colunaClima = document.createElement('div');
        colunaClima.className = 'dia-clima';

        const icone = document.createElement('i');
        icone.className = `wi ${climaInfo.icon}`;

        const spanDesc = document.createElement('span');
        spanDesc.className = 'dia-desc';
        spanDesc.textContent = climaInfo.label;

        colunaClima.append(icone, spanDesc);

        // 4. Coluna de Temperaturas
        const colunaTemps = document.createElement('div');
        colunaTemps.className = 'dia-temps';

        const spanMax = document.createElement('span');
        spanMax.className = 'max';
        spanMax.textContent = `${Math.round(daily.temperature_2m_max[i])}°`;

        const spanMin = document.createElement('span');
        spanMin.className = 'min';
        spanMin.textContent = `${Math.round(daily.temperature_2m_min[i])}°`;

        colunaTemps.append(spanMax, spanMin);

        // 5. Montar Card e adicionar à lista
        card.append(colunaData, colunaClima, colunaTemps);
        elementos.lista.appendChild(card);
    }
}

/**
 * Coordena a chamada das APIs e atualização dos dados.
 */
async function buscarDadosClima() {
    const busca = elementos.input.value.trim();
    if (!busca) return;

    elementos.btnBuscar.classList.add('carregando');

    try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(busca)}&count=1&language=pt&format=json`);
        const geoData = await geoRes.json();

        if (!geoData.results) throw new Error("Cidade não encontrada. Verifique a ortografia.");

        const loc = geoData.results[0];
        const climaRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`);
        const climaData = await climaRes.json();

        // Atualização da UI com textContent (Seguro)
        elementos.cidade.textContent = `${loc.name}, ${loc.country}`;
        elementos.temp.textContent = Math.round(climaData.current_weather.temperature);
        elementos.tempMax.textContent = Math.round(climaData.daily.temperature_2m_max[0]);
        
        const info = TRADUCAO_CLIMA[climaData.current_weather.weathercode] || { label: "N/A", icon: "wi-na" };
        elementos.desc.textContent = info.label;
        elementos.icone.className = `wi ${climaData.current_weather.is_day ? info.icon : (info.night || info.icon)}`;
        
        const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(/\bDe\b/g, 'de');
        elementos.data.textContent = hoje;

        // Alterna Modo Escuro baseado na API
        document.body.classList.toggle('dark-mode', !climaData.current_weather.is_day);

        renderizarDias(climaData.daily);
        alternarTelas(true);
        elementos.erro.classList.add('oculto');

    } catch (err) {
        // Exibe mensagem amigável em vez do erro bruto do sistema
        elementos.erro.textContent = err.message;
        elementos.erro.classList.remove('oculto');
    } finally {
        elementos.btnBuscar.classList.remove('carregando');
    }
}

// Event Listeners
elementos.btnBuscar.addEventListener('click', buscarDadosClima);
elementos.btnVoltar.addEventListener('click', () => alternarTelas(false));
elementos.input.addEventListener('keypress', (e) => e.key === 'Enter' && buscarDadosClima());
// Lógica de abertura/fechamento
elementosLateral.btnInfo.addEventListener('click', () => {
    elementosLateral.painel.classList.remove('fechado');
});

elementosLateral.btnFechar.addEventListener('click', () => {
    elementosLateral.painel.classList.add('fechado');
});

// Fechar ao clicar fora do conteúdo
window.addEventListener('click', (e) => {
    if (e.target === elementosLateral.painel) {
        elementosLateral.painel.classList.add('fechado');
    }
});

// Exportação para o ambiente de testes (Jest)
if (typeof module !== 'undefined') {
    module.exports = { buscarDadosClima, renderizarDias, alternarTelas };
}