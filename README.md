# Moto Creator Studio

Plataforma interativa para personalização e configuração de motocicletas com seleção de acessórios, cotação de preços e geração de orçamentos em PDF.

## 🌐 Link de Produção

**URL**: https://expotechshowcase.com.br/

## 📋 Sobre o Projeto

O Moto Creator Studio é uma aplicação web moderna que permite aos usuários:
- Explorar um catálogo de motocicletas
- Personalizar modelos com diversos acessórios
- Visualizar mudanças em tempo real
- Gerar orçamentos em PDF personalizados
- Solicitar cotações com diferentes opções de parcelamento

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js instalado ([instale com nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- Bun package manager (recomendado) ou npm

### Passos para Setup

```sh
# Step 1: Clone o repositório
git clone <YOUR_GIT_URL>

# Step 2: Navegue até o diretório do projeto
cd moto-creator-studio

# Step 3: Instale as dependências
bun install
# ou
npm i

# Step 4: Inicie o servidor de desenvolvimento
bun run dev
# ou
npm run dev
```

A aplicação estará disponível em `http://localhost:5173/`

### Outros Comandos Disponíveis

```sh
# Build para produção
bun run build

# Executar testes
bun run test

# Lint do código
bun run lint
```

## 🛠️ Tecnologias Utilizadas

Este projeto foi desenvolvido com:

- **Vite** - Build tool rápido e moderno
- **TypeScript** - Tipagem estática para JavaScript
- **React** - Biblioteca de UI
- **shadcn-ui** - Componentes de UI de alta qualidade
- **Tailwind CSS** - Framework CSS utilitário
- **Vitest** - Framework de testes unitários
- **Bun** - Runtime JavaScript rápido

## 📦 Estrutura do Projeto

```
src/
├── components/      # Componentes React reutilizáveis
├── pages/          # Páginas da aplicação
├── api/            # Integração com APIs
├── hooks/          # React hooks customizados
├── data/           # Dados estáticos/mock
├── lib/            # Utilitários
└── mocks/          # Dados de teste
```

## 🚀 Deployment

Para fazer deploy em produção:

```sh
# Build da aplicação
bun run build

# O arquivo gerado estará em 'dist/'
# Faça upload do conteúdo para seu servidor ou plataforma de hosting
```

## 📝 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as variáveis necessárias (se aplicável).

## 💡 Funcionalidades Principais

- ✨ Catálogo interativo de motocicletas
- 🎨 Personalização em tempo real
- 📊 Seletor de acessórios com visualização
- 💰 Cálculo dinâmico de preços
- 📄 Geração de PDF com cotações
- 📱 Design responsivo

## 📧 Contato e Suporte

Para dúvidas ou sugestões, acesse https://expotechshowcase.com.br/

## 👨‍💻 Autor

**Junior Oliveira**
- GitHub: [JuniorOliveiraj](https://github.com/JuniorOliveiraj)
- Site: https://www.juniorbelem.com/
