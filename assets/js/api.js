// MAPEAMENTO DE ELEMENTOS
const inputCidade = document.getElementById('inputCidade');
const btnBuscar = document.getElementById('btnBuscar');
const containerResultado = document.getElementById('resultado');
const localizacaoInfo = document.getElementById('localizacao');
const imgIcone = document.getElementById('imgIconeClima'); // Captura a tag img
const valorTemperatura = document.getElementById('valorTemperatura');
const mensagemErro = document.getElementById('mensagemErro');

// FUNÇÃO PARA MAPEARE O CÓDIGO PARA O ARQUIVO PNG
// Retorna o caminho relativo: 'assets/images/X.png'
function obterCaminhoIcone(code) {
    // Lista de códigos que temos ícones específicos
    // Se você baixar mais ícones, adicione o código aqui.
    const codigosComIcone = [0, 1, 2, 3, 45, 61, 63, 80, 95,]; 

    // Se o código da API estiver na nossa lista, usamos ele.
    if (codigosComIcone.includes(code)) {
        return `assets/images/${code}.png`;
    } 
    
    // Caso contrário, usamos um ícone padrão
    return 'assets/images/default.png';
}

// FUNÇÃO PRINCIPAL
async function buscarClima() {
    const cidadeInput = inputCidade.value.trim();
    if (!cidadeInput) return;

    try {
        // 1. Geocoding
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidadeInput)}&count=1&language=pt&format=json`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("Cidade não encontrada.");
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2. Weather (pede também 'current_weather')
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        // Extrai dados do clima atual
        const { temperature, weathercode } = weatherData.current_weather;

        // 3. Atualizar a Tela (UI)
        mensagemErro.textContent = "";
        localizacaoInfo.textContent = `${name}, ${country}`;
        valorTemperatura.textContent = temperature;
        // --- NOVA LÓGICA DO ÍCONE ---
        // 1. Descobre qual ícone usar baseados no código
        const caminhoIcone = obterCaminhoIcone(weathercode);
        // 2. Altera o 'src' da tag <img> no HTML
        imgIcone.src = caminhoIcone;
        // 3. Mostra a imagem (remove a classe 'oculto' específica dela)
        imgIcone.classList.remove('oculto');

        containerResultado.classList.remove('oculto');

    } catch (error) {
        // Se der erro, escondemos o ícone e mostramos o erro
        localizacaoInfo.textContent = "";
        valorTemperatura.textContent = "";
        imgIcone.classList.add('oculto'); // Garante que o ícone antigo suma
        mensagemErro.textContent = error.message;
        containerResultado.classList.remove('oculto');
    }
}

// OUVINTES DE EVENTOS
btnBuscar.addEventListener('click', buscarClima);
inputCidade.addEventListener('keypress', (e) => { if (e.key === 'Enter') buscarClima(); });