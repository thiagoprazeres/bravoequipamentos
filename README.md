# Bravo Equipamentos — Site Institucional

Site institucional da **Bravo Equipamentos**, empresa de locação e venda de containers habitáveis em Recife e Pernambuco.

🌐 [bravoequipamentos.com](https://bravoequipamentos.com)

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Angular 22.3.2 (standalone), com CLI, build e SSR 22.3.1 |
| Linguagem | TypeScript 6.0 |
| Estilização | Tailwind CSS v4 |
| Ícones | lucide-angular |
| Formulários | Reactive Forms (`@angular/forms`) |
| Máscara de input | Maskito |
| Galeria de fotos | lightgallery |
| Animação de logo | GSAP 3 *(lazy — carregado apenas na home)* |
| Fonte | Inter Variable (`@fontsource-variable/inter`) |
| Deploy | Netlify (com SSR + formulários nativos) |

---

## Páginas

| Rota | Componente | Descrição |
|---|---|---|
| `/` | `HomeComponent` | Landing page principal |
| `/containers` | `ContainersComponent` | Catálogo de containers com modal de plantas |
| `/stand-de-vendas` | `StandDeVendasComponent` | Página de produto — Stand de Vendas em Container |
| `/sobre-a-bravo` | `SobreComponent` | História, diferenciais e valores |
| `/clientes` | `ClientesComponent` | Clientes e depoimentos |
| `/fale-conosco` | `ContatoComponent` | Formulário de orçamento + mapa |
| `/**` | `NotFoundComponent` | Página 404 personalizada |

---

## Qualidade

### Performance em produção

Medição em **10/12/2026** na home de [bravoequipamentos.com](https://bravoequipamentos.com/), que servia Angular **21.2.7** na data. Uma execução local do Lighthouse CLI **13.8.0** por perfil, com as configurações padrão de celular e desktop.

| Métrica | Celular simulado | Desktop simulado |
|---|---:|---:|
| Performance (0–100) | 79 | 97 |
| LCP | 5,79 s | 1,22 s |
| CLS | 0,000 | 0,018 |
| FCP | 1,00 s | 0,26 s |
| TBT | 44 ms | 0 ms |
| Acessibilidade (0–100) | 96 | 92 |
| Boas práticas (0–100) | 100 | 100 |
| SEO (0–100) | 100 | 100 |

O LCP no celular simulado ficou acima do limiar de 4 s. Em uma navegação adicional com o Chrome DevTools, sem cache e sem limitação de rede ou CPU, o LCP foi de 1,07 s. O elemento de LCP foi `/images/hero-bg.webp` (605 kB), cujo carregamento ocupou 913 ms no trace. O Lighthouse estimou uma redução de aproximadamente 522 KiB nessa imagem no perfil móvel. O Chrome DevTools indicou ausência de dados de campo do CrUX para a URL. [Limiares de Web Vitals](https://web.dev/articles/vitals)

Para reproduzir com Chrome instalado, use o perfil padrão para celular e adicione `--preset=desktop` para desktop.

```bash
npx --yes lighthouse@13.8.0 https://bravoequipamentos.com/ --chrome-flags="--headless"
```

### Otimização da home em build local

A home passou a carregar um fundo WebP de 52 kB no celular e de 169 kB no desktop. A foto lateral tem versões responsivas e só é baixada no desktop. As fotos do catálogo são carregadas à medida que se aproximam da área visível.

Comparação com Lighthouse CLI 13.8.0 em 10/12/2026, usando builds Angular 22.3.2 servidos localmente com gzip para HTML, CSS e JS. Uma execução por perfil antes da otimização e duas após.

| Perfil | Performance antes → depois | LCP antes → depois |
|---|---:|---:|
| Celular simulado | 75 → 100 | 10,66 s → 1,66 s nas duas execuções |
| Desktop simulado | 92 → 100 | 1,87 s → 0,73–0,75 s |

### Lighthouse — Comparativo histórico

| Categoria | bravoequipamentos.com (antes) | bravoequipamentos.netlify.app (depois) | Δ |
|---|---|---|---|
| Performance | 69 | **88** | +19 |
| Accessibility | 57 | **96** | +39 |
| Best Practices | 100 | **100** | = |
| SEO | 91 | **100** | +9 |

### SEO & Metadados
- Canonical URL por página via `CanonicalService`
- JSON-LD `LocalBusiness` + `FAQPage`
- Open Graph + Twitter Card por página
- `robots.txt` com referência ao `sitemap.xml`
- Apple Touch Icon + Web App Manifest (PWA)

### Acessibilidade (WCAG AA)
- Skip navigation link
- `aria-expanded` em todos os acordeões FAQ
- `aria-modal` + `aria-labelledby` no `<dialog>` de plantas
- `prefers-reduced-motion` — desativa animações/transições via CSS
- Contraste de cores validado

### Bundle (produção)

| Chunk | Tamanho raw |
|---|---|
| `main.js` (inicial) | 46 kB |
| `home-component` *(lazy — inclui GSAP)* | 92 kB |
| `stand-de-vendas-component` *(lazy)* | 63 kB |
| `containers-component` *(lazy)* | 49 kB |
| `contato-component` *(lazy)* | 47 kB |
| `clientes-component` *(lazy)* | 24 kB |

---

## Desenvolvimento

Use Node.js 24.15 ou posterior na série 24. As demais versões compatíveis estão na documentação do Angular. [Compatibilidade de versões](https://angular.dev/reference/versions)

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento (SSR)
ng serve

# Build de produção
ng build
```

O servidor de desenvolvimento estará disponível em `http://localhost:4200/`.

---

## Estrutura relevante

```
src/
├── app/
│   ├── core/
│   │   ├── components/
│   │   │   ├── header/
│   │   │   └── footer/
│   │   ├── data/
│   │   │   ├── containers.data.ts     # Fonte única dos 7 produtos (CONTAINERS[])
│   │   │   └── clients.data.ts        # 87 logos de clientes (CLIENTS[])
│   │   ├── models/
│   │   │   ├── container.model.ts     # Interface Container (slug, name, photos…)
│   │   │   └── client.model.ts        # Interface Client (logo, category)
│   │   └── services/
│   │       └── canonical.service.ts   # Gerencia <link rel="canonical">
│   ├── pages/
│   │   ├── home/
│   │   ├── containers/
│   │   ├── stand-de-vendas/
│   │   ├── sobre/
│   │   ├── clientes/
│   │   ├── contato/
│   │   └── not-found/
│   ├── app.routes.ts                  # Lazy loading por rota
│   └── app.ts                         # App root + scroll progress
├── public/
│   ├── images/                        # Imagens locais em WebP (cwebp q85)
│   │   ├── gallery/                   # Fotos extras p/ lightbox (extraídas do PDF)
│   │   ├── layouts/                   # Plantas baixas dos containers
│   │   └── LOGOMARCAS/                # Logos de clientes (87 arquivos)
│   ├── robots.txt
│   ├── sitemap.xml
│   └── logos/
├── scripts/
│   └── migrate-images.sh              # Script de download + conversão WebP
├── insumos/
│   └── fotos/                         # Imagens brutas extraídas do PDF (não versionadas)
└── styles.css                         # Estilos globais + animações
```

---

## Padrões de código

- Componentes standalone (sem `NgModule`)
- Estado local com `signal()` e `computed()`
- `ChangeDetectionStrategy.OnPush` em todos os componentes
- `inject()` para injeção de dependências
- Controle de fluxo nativo (`@for`, `@if`, `@switch`) — sem `*ngFor`/`*ngIf`
- Sem `CommonModule` em nenhum componente
- Formulários com **Reactive Forms** (`FormGroup`, `FormControl`, `Validators`)
- Entidades `Container` e `Client` modeladas em `core/models/` com fonte única em `core/data/`
- Catálogo com **7 produtos** identificados por `slug` — `badges[]`, `photos[]` e `layout` configuráveis por dado
- **87 clientes** em `CLIENTS[]` — marquee na home e filtro por categoria em `/clientes`
- Todas as imagens locais em `/public/images/` (WebP); fotos de galeria em `/public/images/gallery/`
