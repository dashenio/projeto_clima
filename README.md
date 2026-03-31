# 🌤️ Clima Pro

O **Clima Pro** é uma aplicação web moderna de previsão do tempo que combina uma interface oceânica intuitiva com dados precisos em tempo real. O projeto utiliza JavaScript puro (Vanilla JS) para integrar geolocalização e previsões meteorológicas, oferecendo uma experiência dinâmica com troca automática de temas baseada no horário local da cidade pesquisada.

------

## 📱 Visualização

Nesta seção, você pode conferir a interface do **Clima Pro** em funcionamento, destacando a transição suave entre a busca e o resultado, além do modo escuro automático.

<p align="center"> <img src="https://ik.imagekit.io/dashen/weather.gif?updatedAt=1775000641379" alt="Demonstração do Clima Pro" width="350px"> </p>

> **Nota:** A interface adapta suas cores dinamicamente. Se a cidade pesquisada estiver no período da noite, o **Modo Escuro** é ativado automaticamente para uma melhor experiência visual.

------

## ✨ Funcionalidades Principais

- **Busca Global:** Encontre o clima de qualquer cidade do mundo através da integração com a API de Geocodificação.
- **Modo Escuro Inteligente:** A interface altera automaticamente as cores (Dark/Light mode) baseando-se no estado `is_day` retornado pela API para a localização consultada.
- **Previsão Estendida:** Exibição detalhada para os próximos **5 dias**, incluindo temperaturas máxima/mínima e ícones contextuais.
- **Feedback Visual:** Estados de carregamento (*skeleton/spinner*) e tratamento de erros amigável para cidades não encontradas ou falhas de conexão.
- **Design Responsivo:** Layout otimizado para dispositivos móveis e desktops, garantindo legibilidade em qualquer tela.

------

## 🚀 Tecnologias Utilizadas

O projeto foi construído focando em performance e simplicidade, sem a necessidade de frameworks pesados:

- **HTML5:** Estrutura semântica para acessibilidade.
- **CSS3 (Variáveis & Grid/Flexbox):** Estilização avançada com sistema de temas dinâmicos.
- **JavaScript (ES6+):** Lógica de consumo de API assíncrona (`fetch`, `async/await`).
- **Weather Icons:** Biblioteca de ícones específicos para condições climáticas.
- **Open-Meteo API:** Provedor de dados meteorológicos de alta precisão (Open Source).

------

## 📦 Instalação e Uso

Para rodar o projeto localmente, siga os passos abaixo:

1. **Clone o repositório**

   ```
   git clone https://github.com/dashenio/projeto_clima.git
   ```
   
2. **Acesse a pasta do projeto**

   ```
   cd projeto_clima
   ```
   
3. **Instale as dependências (para ambiente de testes)**

   ```
   npm install
   ```
   
4. **Execução**

   - Abra o arquivo `index.html` no seu navegador.
   - *Dica:* Utilize a extensão **Live Server** no VS Code para uma melhor experiência de desenvolvimento.

------

## 🧪 Testes

O projeto conta com uma suíte de testes para garantir a integridade das funções de busca e renderização. Para executar:

```
npm test
```
### Cobertura dos Testes

A suíte de testes atual valida:

- **Renderização de Interface:** Verifica se os dados da API são injetados corretamente nos elementos HTML (nome da cidade, temperatura, ícones).
- **Lógica de Negócio:** Valida o processamento das coordenadas geográficas e a tradução dos códigos de clima.
- **Tratamento de Erros:** Garante que mensagens amigáveis sejam exibidas para cidades inexistentes ou falhas de conexão.
- **Interação de UI:** Testa o funcionamento do Modo Escuro automático e a abertura/fechamento do painel lateral de informações.
- **Segurança:** Confirma que a manipulação do DOM ocorre de forma segura, prevenindo injeções de script.

------

## 🌐 Consumo de Dados (API)

A aplicação realiza um fluxo de duas chamadas principais:

1. **Geocoding API:** Converte o texto digitado (ex: "Londres") em coordenadas geográficas.
2. **Forecast API:** Utiliza a latitude e longitude para buscar o clima atual e a previsão diária.

**Exemplo de Resposta Processada:**

JSON

```
{
  "city": "São Paulo, Brazil",
  "current": {
    "temp": 24,
    "condition": "Céu limpo",
    "is_day": 1
  }
}
```

------

## 🛡️ Tratamento de Erros

- **Busca Vazia:** O sistema impede a requisição se o campo estiver em branco.
- **Local não encontrado:** Exibe mensagem clara: *"Cidade não encontrada. Verifique a ortografia."*
- **Resiliência de Rede:** Feedback visual caso ocorra erro de conexão com os servidores da Open-Meteo.

------

## 🔮 Roadmap / Melhorias Futuras

- [ ] Adicionar suporte a gráficos de variação de temperatura (ex: Chart.js).
- [ ] Implementar busca por voz.
- [ ] Salvar as "Cidades Favoritas" no LocalStorage do navegador.

------

<p align="center"> Desenvolvido com 💙 por <strong>Vivian</strong> como exemplo de integração de APIs e testes em JavaScript.</p>