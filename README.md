# Budget Familiar App

Um aplicativo completo para gerenciamento financeiro familiar com organização por ano/mês.

## 🌟 Funcionalidades

### 🔐 Autenticação
- Sistema de login e registro
- Interface moderna e intuitiva

### 📅 Organização Temporal
- Navegação por ano e mês
- Foco no ano de 2025
- Resumo anual completo

### 💰 Gestão Financeira
- Controle de receitas e despesas
- Cartões de crédito e débito
- Categorias personalizáveis
- Membros da família

### 📊 Dashboard
- Cards financeiros por período
- Resumo anual com visão mensal
- Transações detalhadas

## 🚀 Tecnologias Utilizadas

- **Frontend**: Next.js 15, React 19, TypeScript
- **Estilos**: Tailwind CSS, shadcn/ui
- **Banco de Dados**: Prisma ORM com SQLite
- **Estado**: Zustand, TanStack Query
- **Autenticação**: NextAuth.js
- **Deploy**: Vercel

## 🛠️ Instalação Local

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos
1. Clone o repositório
```bash
git clone https://github.com/TeoNascim/budget-familiar-app.git
cd budget-familiar-app
```

2. Instale as dependências
```bash
npm install
```

3. Configure as variáveis de ambiente
```bash
cp .env.example .env
```

4. Execute o banco de dados
```bash
npm run db:push
```

5. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

6. Acesse o aplicativo
```
http://localhost:3000
```

## 📱 Como Usar

1. **Faça login** ou crie uma conta
2. **Selecione o período** desejado (ano/mês)
3. **Adicione membros** da família
4. **Crie categorias** para organizar transações
5. **Cadastre cartões** de crédito/débito
6. **Adicione transações** do período
7. **Acompanhe o resumo** anual

## 🌐 Deploy

O aplicativo está configurado para deploy na Vercel:

[Link do aplicativo](https://budget-familiar-app.vercel.app)

### Variáveis de Ambiente Necessárias

- `DATABASE_URL`: URL do banco de dados de produção
- `NEXTAUTH_URL`: URL do aplicativo em produção
- `NEXTAUTH_SECRET`: Chave secreta para autenticação

## 📝 Licença

MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Desenvolvedor

Desenvolvido por [TeoNascim](https://github.com/TeoNascim)

---

**Gerado com [Claude Code](https://claude.ai/code)**