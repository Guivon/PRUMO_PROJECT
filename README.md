# Prumo — Hub de serviços fiscais, tributários e econômicos

O Prumo conecta **startups e empresas emergentes** a **prestadoras de serviços especializadas** em três áreas: **Fiscal**, **Tributário** e **Econômico**. As prestadoras divulgam seu trabalho no catálogo e oferecem **serviços avulsos** (para um gestor ou profissional) ou **pacotes** (para a empresa). Os clientes comparam as prestadoras e pedem contato direto pela plataforma.

> **Status:** protótipo de front-end. Os dados são fictícios e ficam só na memória do navegador. O banco de dados em SQL Server está planejado, mas ainda não foi implementado.

---

## Tecnologias

| Camada | Tecnologia | Situação |
|---|---|---|
| Estrutura | HTML5 | Implementado |
| Estilo | CSS3 (variáveis CSS, Grid, Flexbox) | Implementado |
| Comportamento | JavaScript puro (sem frameworks) | Implementado |
| Banco de dados | Microsoft SQL Server | Planejado |

Não há dependências externas, bibliotecas nem etapa de build.

---

## Estrutura do projeto

```
├── README.md            # Este arquivo
├── Diagrama.md          # Diagramas do projeto (em construção)
└── PRUMO-main/
    ├── index.html       # Página única com todas as telas (SPA)
    ├── style.css        # Estilos, temas claro/escuro e alto contraste
    ├── script.js        # Navegação, dados de exemplo e regras das telas
    └── README.md        # Notas rápidas do protótipo
``
