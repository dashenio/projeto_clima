# 🌤️ App de Clima - JS Vanilla

### 📝 Visão Geral do Projeto

O **App de Clima** é uma aplicação web leve e intuitiva que permite aos usuários consultar a previsão do tempo de qualquer cidade do mundo em tempo real. O projeto utiliza JavaScript puro (Vanilla JS) para consumir dados meteorológicos e geográficos, focando em uma experiência de usuário fluida e com feedback visual imediato.

------

### ⚙️ Instruções de Instalação

Para configurar o projeto localmente e preparar o ambiente de testes, siga os passos abaixo:

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/dashenio/projeto_clima.git
   ```

2. **Navegue até a pasta do projeto:**

   ```bash
   cd projeto_clima
   ```

3. **Instale as dependências (necessário para os testes):**

   ```bash
   npm install
   ```

------

### 🚀 Guia de Uso

Para rodar a aplicação:

1. Abra o arquivo `index.html` diretamente em seu navegador ou utilize a extensão *Live Server* do VS Code.

2. No campo de busca, digite o nome de uma cidade (ex: "Rio de Janeiro") e clique em **Buscar** ou pressione **Enter**.

3. Para executar a suíte de testes automatizados, utilize o comando:

   ```bash
   npm test
   ```

------

### 📊 Exemplo de Resultado

Ao realizar uma busca bem-sucedida, o app processa os dados e atualiza a interface:

**Trecho do Objeto de Resposta (Mock):**

JSON

```json
{
  "name": "Rio",
  "country": "Brasil",
  "temperature": 30,
  "weathercode": 0,
  "is_day": 1
}
```

*O resultado no navegador exibirá o nome da cidade, temperatura arredondada, ícone de sol e fundo claro (modo dia).*

------

### ✨ Funcionalidades

- **Busca Dinâmica:** Integração entre geocodificação e previsão meteorológica.
- **Alternância de Tema:** Mudança automática para *Dark Mode* caso seja noite na localização pesquisada.
- **Ícones Contextuais:** Mapeamento de códigos da API para ícones específicos de clima (sol, chuva, névoa, etc.).
- **Formatação Local:** Exibição da data e hora formatadas conforme o padrão brasileiro.

------

### 🛡️ Tratamento de Erros

O sistema foi projetado para ser resiliente e guiar o usuário em caso de problemas:

- **Cidades Inexistentes:** Exibe "Cidade não encontrada. Verifique a ortografia.".
- **Falha de Conexão:** Alerta sobre erros de rede ou indisponibilidade da API.
- **Rate Limit:** Trata o erro 429 quando o limite de requisições é atingido.
- **Entrada Vazia:** Bloqueia a execução da busca se o campo estiver em branco.

------

### 🌐 Informações da API

A aplicação consome dados da **[Open-Meteo](https://open-meteo.com/)**, uma API de código aberto que não requer chave de acesso para uso padrão:

- **Geocoding API:** Utilizada para converter o nome da cidade em coordenadas (Latitude/Longitude).
- **Weather Forecast API:** Utilizada para obter as condições climáticas atuais baseadas nas coordenadas.

------

### 🔮 Melhorias Futuras

- [ ] Implementar previsão para os próximos 7 dias.
- [ ] Adicionar gráficos de variação de temperatura ao longo do dia.

------

<p align="center">Desenvolvido por <strong>Vivian</strong> como exemplo de integração de APIs e testes em JavaScript.</p>