# 🍕 Pizzaria Delivery - Landing Page

Página de apresentação (landing page) para o sistema completo de delivery de pizza, composta por:
- **App Mobile** (Flutter) - Para clientes finais
- **Sistema Desktop** (WPF/.NET) - Para administração do restaurante

## 📁 Estrutura de Arquivos

```
LandingPage/
├── index.html      # HTML principal da landing page
├── styles.css      # Estilos CSS completos (mobile-first, responsivo)
├── script.js       # JavaScript vanilla (ES6+, sem dependências)
└── README.md       # Este arquivo
```

## 🚀 Como Visualizar

### Opção 1: Abrir direto no navegador
```bash
# Windows
start LandingPage/index.html

# Linux/Mac
open LandingPage/index.html
```

### Opção 2: Servidor local (recomendado para desenvolvimento)
```bash
# Python 3
cd LandingPage && python -m http.server 8080

# Node.js (npx)
cd LandingPage && npx serve

# PHP
cd LandingPage && php -S localhost:8080
```
Depois acesse: http://localhost:8080

## ✨ Funcionalidades Implementadas

### 🎨 Design & UX
- **Mobile-first** responsivo (breakpoints: 480px, 768px, 1024px)
- **Dark mode** manual (toggle no nav, persistido no localStorage)
- **Animações suaves** com IntersectionObserver
- **Reduced motion** respeitado (prefers-reduced-motion)
- **Acessibilidade** (ARIA, focus-visible, semântico)
- **Performance** (CSS otimizado, JS modular, lazy load ready)
- **Paleta branco/laranja** consistente com os apps mobile e desktop

### 📱 Seções da Página
1. **Hero** - Apresentação principal com cards ilustrativos animados (Mobile, Desktop, API)
2. **Funcionalidades** - 6 cards com features detalhadas
3. **Plataformas** - Comparativo Mobile vs Desktop com stacks tecnológicas
4. **Download** - Cards de download (placeholders) + área "Em desenvolvimento"
5. **Tecnologias** - Stack completa organizada por categoria
6. **CTA** - Call to action para GitHub e contato
7. **Footer** - Links de navegação, legal, social

### 🔧 Interatividade (JavaScript)
- **Menu mobile** hamburger com focus trap
- **Header scroll effect** (sombra/background dinâmico)
- **Smooth scroll** para links âncora
- **Scroll animations** via IntersectionObserver
- **Download buttons** com estados (disabled, toast notifications)
- **QR Code modal** (placeholder para futuro)
- **Notify button** com prompt de email
- **Parallax sutil** nos cards ilustrativos (respeita reduced motion)

## 🎯 Download Buttons - Status Atual

> ⚠️ **IMPORTANTE**: Os botões de download são **placeholders demonstrativos**.
> - Estão `disabled` por padrão
> - Mostram toast informativo ao clicar
> - QR Code modal abre mas mostra placeholder
> - Botão "Me avise" abre prompt de email (simulado)

### Quando os builds estiverem prontos:
1. Remover `disabled` dos botões `.download-btn`
2. Atualizar `href` para URLs reais dos binários
3. Implementar geração real de QR Codes
4. Conectar "Me avise" a backend real (newsletter/email)

## 🛠 Personalização

### Cores (CSS Custom Properties)
Edite `:root` em `styles.css`:
```css
:root {
    --color-primary: #FF6B35;        /* Laranja principal */
    --color-primary-dark: #E85D2E;   /* Hover */
    --color-primary-light: #FFF0EB;  /* Backgrounds sutis */
    --color-background: #FFFFFF;     /* Branco principal */
    --color-surface: #F8F8F8;        /* Cinza claro sutil */
    /* ... mais variáveis */
}
```

### Conteúdo
Edite `index.html` para alterar:
- Textos, títulos, descrições
- Features das plataformas
- Stack tecnológica
- Links de contato/GitHub
- Informações de versão/tamanho

### Comportamento
Edite `script.js`:
- Tempos de debounce/throttle
- Mensagens de toast
- Lógica de download/QR code
- Animações

## 📦 Deploy

### GitHub Pages
```bash
# Na raiz do repo
git subtree push --prefix LandingPage origin gh-pages
```

### Netlify/Vercel
- Conecte o repositório
- Build command: (nenhum - site estático)
- Publish directory: `LandingPage`

### Servidor próprio
- Copie a pasta `LandingPage/` para o servidor web
- Configure como site estático

## 🔗 Integração com o Projeto Principal

Esta landing page fica em `LandingPage/` na raiz do repositório, separada de:
- `Mobile/` - App Flutter
- `Desktop/` - Sistema WPF

Para linkar nos repositórios:
```html
<!-- No README principal do repo -->
[![Landing Page](https://img.shields.io/badge/Landing%20Page-Online-FF6B35?style=for-the-badge)](https://seu-usuario.github.io/Pizzaria/LandingPage/)
```

## 📋 Checklist para Produção

- [ ] Builds assinados (code signing) disponíveis
- [ ] URLs de download reais configuradas
- [ ] QR Codes gerados dinamicamente
- [ ] Formulário "Me avise" conectado a backend
- [ ] Analytics (GA4/Plausible) adicionado
- [ ] Meta tags Open Graph/Twitter Card
- [ ] Sitemap.xml e robots.txt
- [ ] Certificado SSL ativo
- [ ] Cache headers configurados no servidor
- [ ] Compressão gzip/brotli ativada

## 📄 Licença

Parte do projeto **Pizzaria Delivery** - veja [LICENSE](../LICENSE) na raiz do repositório.

---

**Desenvolvido com** HTML5, CSS3 e JavaScript Vanilla (ES6+)