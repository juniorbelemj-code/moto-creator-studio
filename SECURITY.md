# 🔐 Guia de Segurança - Moto Creator Studio

## Implementações de Segurança

### 1. **Armazenamento Seguro de Tokens**
- ✅ **sessionStorage em vez de localStorage**
  - sessionStorage limpa automaticamente ao fechar a aba
  - Reduz o tempo de exposição do token

- ✅ **Criptografia AES-256**
  - Tokens são criptografados antes de armazenar
  - Chave configurável via `VITE_ENCRYPTION_KEY`
  - Usa a biblioteca `crypto-js`

### 2. **Variáveis de Ambiente Protegidas**
```env
VITE_API_BASE_URL=https://sua-api.com
VITE_TENANT_NAME=seu-tenant.com
VITE_ENCRYPTION_KEY=sua-chave-segura-aqui
```

- Arquivo `.env` nunca é commitado (configurado em `.gitignore`)
- Credenciais sensíveis fora do código-fonte
- Diferentes valores por ambiente (dev, staging, prod)

### 3. **JWT Decode Seguro**
- Usa biblioteca `jwt-decode` (mais robusta)
- Validação e sanitização de tokens
- Verificação automática de expiração

### 4. **Proteção de Rotas**
- `ProtectedRoute` verifica autenticação
- Redireciona não autenticados para `/login`
- Limpa dados ao fazer logout

## ✅ Checklist de Segurança

- [x] Tokens criptografados em repouso
- [x] Uso de sessionStorage (limpa ao fechar)
- [x] Variáveis sensíveis em `.env`
- [x] Validação de expiração de token
- [x] Rotas protegidas
- [x] Sanitização de dados
- [x] Logout completo (limpa tudo)

## 🔒 Boas Práticas Adicionais

### Implementar no Backend:
1. **HTTPS obrigatório** - Sempre usar HTTPS
2. **CORS configurado** - Permitir apenas origens conhecidas
3. **Rate limiting** - Limitar tentativas de login
4. **Refresh Token Rotation** - Rotacionar refresh tokens
5. **CSRF Protection** - Proteger contra CSRF

### No Frontend:
1. **Content Security Policy (CSP)** - Proteger contra XSS
2. **HTTPOnly Cookies** - Se backend suportar
3. **Token refresh automático** - Antes de expirar
4. **Audit logs** - Registrar ações sensíveis
5. **Validação de entrada** - Sanitizar dados do usuário

## 🚀 Como Usar

### Armazenar dados criptografados:
```typescript
import { secureStorage } from '@/lib/secureStorage';

// Armazenar
secureStorage.setItem('chave', 'valor');

// Recuperar
const valor = secureStorage.getItem('chave');

// Remover
secureStorage.removeItem('chave');
```

### Gerar hash seguro:
```typescript
import { hashData } from '@/lib/secureStorage';

const hash = hashData('dados-sensíveis');
```

## 📋 Variáveis Necessárias

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `VITE_API_BASE_URL` | URL da API | `https://api.exemplo.com` |
| `VITE_TENANT_NAME` | Nome do tenant | `seu-tenant.com.br` |
| `VITE_ENCRYPTION_KEY` | Chave AES-256 | Mín. 32 caracteres |

## ⚠️ Nunca Fazer

❌ Armazenar tokens em localStorage sem criptografia  
❌ Commitar arquivo `.env` com credenciais  
❌ Usar chaves de criptografia fracas  
❌ Expirar tokens muito rapidamente ou muito lentamente  
❌ Logar tokens em console em produção  

## 🛠️ Manutenção

1. Atualizar dependências regularmente:
   ```bash
   bun update
   ```

2. Revisar logs de segurança
3. Monitorar tentativas de autenticação falhadas
4. Rotacionar chaves de criptografia periodicamente

---

**Última atualização:** Janeiro 2026  
**Versão:** 1.0
