# 🌤️ Weather App - JS Vanilla

Uma aplicação web simples e elegante para consulta de previsão do tempo em tempo real, utilizando a API pública Open-Meteo. O projeto foca em código limpo, tratamento de erros robusto e testes automatizados.

---

## 🚀 Funcionalidades

- Busca por Cidade: Encontre o clima de qualquer lugar do mundo através de geocodificação dinâmica.

- Modo Noturno Automático: A interface altera o tema (Dark/Light) com base no status is_day retornado pela API

- Ícones Dinâmicos: Utiliza a biblioteca Weather Icons para ilustrar o estado do céu de acordo com o código meteorológico.

- Tratamento de Erros: Mensagens amigáveis para cidades não encontradas, campos vazios ou falhas de conexão.

- Design Responsivo: Interface preparada para diferentes tamanhos de tela.


## 🛠️ Tecnologias Utilizadas
---

- Frontend: HTML5, CSS3, JavaScript (ES6+).

- APIs: [Open-Meteo](https://open-meteo.com/en/docs) para busca de coordenadas e dados meteorológicos.
- Ícones: [Weather Icons](https://erikflowers.github.io/weather-icons/).
- Testes: [Jest](https://jestjs.io/) & [JSDOM](https://github.com/jsdom/jsdom).

## 🧪 Testes Automatizados
----------

O projeto utiliza o Jest para garantir a confiabilidade das funções principais, cobrindo desde o fluxo de sucesso até casos de borda extremos.

**Como rodar os testes:**

**1. Certifique-se de ter o Node.js instalado.**

```bash
node -v
```

**2. Instale as dependências:**

```bash
npm install
```

**3. Execute os testes:**

```bash
npm test
```
**Cenários Testados:**

- Fluxo Principal: Retorno de dados correto para nomes de cidades válidos.

- Validação: Bloqueio de buscas com entrada de texto vazia.

- Erros de API: Tratamento de cidades inexistentes ou mudanças no formato do JSON.

- Resiliência: Comportamento do app em caso de queda de rede ou limite de requisições excedido (Rate Limit).

## 📂 Estrutura de Pastas

---

```bash
├── assets/
│   ├── css/        # Estilização (style.css)
│   └── js/         # Lógica da aplicação (api.js)
├── tests/          # Testes unitários e de integração (api.test.js)
├── index.html      # Estrutura principal da página
└── package.json    # Configurações do ambiente Node e Jest

```

----
<p align="center">Desenvolvido por <strong>Vivian</strong> como exemplo de integração de APIs e testes em JavaScript.</p>

