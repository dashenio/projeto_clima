/**
 * @file api.js
 * @description Lógica de interface e consumo de API com nomes em português e JSDoc.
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
    lista: document.getElementById('listaPrevisao')
};

const TRADUCAO_CLIMA = {
    0: { label: "Céu limpo", icon: "wi-day-sunny", night: "wi-night-clear" },
    1: { label: "Principalmente limpo", icon: "wi-day-cloudy", night: "wi-night-alt-cloudy" },
    2: { label: "Parcialmente nublado", icon: "wi-day-cloudy-high", night: "wi-night-partly-cloudy" },
    3: { label: "Nublado", icon: "wi-cloudy", night: "wi-night-cloudy" }, // CÓDIGO COMUM
    45: { label: "Nevoeiro", icon: "wi-day-fog", night: "wi-night-fog" },
    48: { label: "Nevoeiro com geada", icon: "wi-day-fog", night: "wi-night-fog" },
    51: { label: "Drizzle leve", icon: "wi-day-sprinkle", night: "wi-night-sprinkle" },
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
 * @param {boolean} ativo - Se verdadeiro, mostra o resultado.
 */
function alternarTelas(ativo) {
    if (ativo) {
        elementos.busca.classList.add('oculto');
        elementos.resultado.classList.remove('oculto');
    } else {
        elementos.busca.classList.remove('oculto');
        elementos.resultado.classList.add('oculto');
        elementos.input.value = "";
    }
}

/**
 * Cria os elementos da lista de previsão diária.
 * @param {Object} daily - Dados diários da API.
 */
function renderizarDias(daily) {
    elementos.lista.innerHTML = "";
    // Próximos 5 dias para caber bem no layout
    for (let i = 1; i <= 5; i++) {
        const dataObj = new Date(daily.time[i] + "T00:00:00");
        const diaSemana = dataObj.toLocaleDateString('pt-BR', { weekday: 'long' });
        const dataFormatada = dataObj.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
        
        const climaInfo = TRADUCAO_CLIMA[daily.weathercode[i]] || { label: "Nublado", icon: "wi-cloudy" };

        // Dentro do seu loop for (let i = 1; i <= 5; i++)
        const item = document.createElement('div');
        item.className = 'card-dia';
        item.innerHTML = `
            <div class="dia-coluna">
                <span class="nome-dia">${diaSemana}</span>
                <span class="data-dia">${dataFormatada}</span>
            </div>
            <div class="dia-clima">
                <i class="wi ${climaInfo.icon}"></i>
                <span class="dia-desc">${climaInfo.label}</span>
            </div>
            <div class="dia-temps">
                <span class="max">${Math.round(daily.temperature_2m_max[i])}°</span>
                <span class="min">${Math.round(daily.temperature_2m_min[i])}°</span>
            </div>
        `;
        elementos.lista.appendChild(item);
    }
}

/**
 * Coordena a chamada das APIs e atualização dos dados.
 */
async function buscarDadosClima() {
    const busca = elementos.input.value.trim();
    if (!busca) return;

    // Ativa o estado de carregamento
    elementos.btnBuscar.classList.add('carregando');

    try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(busca)}&count=1&language=pt&format=json`);
        const geoData = await geoRes.json();

        if (!geoData.results) throw new Error("Cidade não encontrada.");
        const loc = geoData.results[0];

        const climaRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`);
        const climaData = await climaRes.json();

        // Atualiza UI
        elementos.cidade.textContent = `${loc.name}, ${loc.country}`;
        elementos.temp.textContent = Math.round(climaData.current_weather.temperature);
        elementos.tempMax.textContent = Math.round(climaData.daily.temperature_2m_max[0]);
        
        const info = TRADUCAO_CLIMA[climaData.current_weather.weathercode] || { label: "N/A", icon: "wi-na" };
        elementos.desc.textContent = info.label;
        elementos.icone.className = `wi ${climaData.current_weather.is_day ? info.icon : (info.night || info.icon)}`;
        
        const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(/\bDe\b/g, 'de');
        elementos.data.textContent = hoje;

        document.body.classList.toggle('dark-mode', !climaData.current_weather.is_day);

        renderizarDias(climaData.daily);
        alternarTelas(true);
        elementos.erro.classList.add('oculto');

    } catch (err) {
        elementos.erro.textContent = err.message;
        elementos.erro.classList.remove('oculto');
    } finally {
        // Remove o estado de carregamento independente do resultado (sucesso ou erro)
        elementos.btnBuscar.classList.remove('carregando');
    }
}

// Listeners
elementos.btnBuscar.addEventListener('click', buscarDadosClima);
elementos.btnVoltar.addEventListener('click', () => alternarTelas(false));
elementos.input.addEventListener('keypress', (e) => e.key === 'Enter' && buscarDadosClima());