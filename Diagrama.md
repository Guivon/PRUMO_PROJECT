# Diagramas do banco de dados — Prumo

## Modelo conceitual

Entidades em retângulos e relacionamentos em losangos. As cardinalidades estão no formato (mínimo, máximo).

```mermaid
flowchart LR
    AREA[AREA]
    PRESTADORA[PRESTADORA]
    SERVICO[SERVICO]
    CLIENTE[CLIENTE]
    PEDIDO[PEDIDO_CONTATO]
    PLANO[PLANO]
    ASSINATURA[ASSINATURA]

    atua{atua em}
    oferece{oferece}
    recebe{recebe}
    refere{refere-se a}
    faz{faz}
    contrata{contrata}
    edo{é do}

    AREA ---|"(1,n)"| atua ---|"(0,n)"| PRESTADORA
    PRESTADORA ---|"(1,1)"| oferece ---|"(0,n)"| SERVICO
    PRESTADORA ---|"(1,1)"| recebe ---|"(0,n)"| PEDIDO
    SERVICO ---|"(0,1)"| refere ---|"(0,n)"| PEDIDO
    CLIENTE ---|"(0,1)"| faz ---|"(0,n)"| PEDIDO
    PRESTADORA ---|"(1,1)"| contrata ---|"(1,n)"| ASSINATURA
    PLANO ---|"(1,1)"| edo ---|"(0,n)"| ASSINATURA
```

**Como ler:** o número ao lado de uma entidade diz quantas vezes ela aparece para cada item do outro lado.
Exemplo: `PRESTADORA (1,1) — oferece — (0,n) SERVICO` quer dizer que uma prestadora oferece de 0 a n serviços, e cada serviço é de exatamente 1 prestadora.

---

## Modelo lógico

Tabelas com colunas, tipos e chaves (PK = chave primária, FK = chave estrangeira, UK = valor único).

```mermaid
erDiagram
    AREA ||--o{ PRESTADORA_AREA : "reúne"
    PRESTADORA ||--|{ PRESTADORA_AREA : "atua em"
    PRESTADORA ||--o{ SERVICO : "oferece"
    PRESTADORA ||--o{ PEDIDO_CONTATO : "recebe"
    SERVICO |o--o{ PEDIDO_CONTATO : "refere-se a"
    CLIENTE |o--o{ PEDIDO_CONTATO : "faz"
    PRESTADORA ||--|{ ASSINATURA : "contrata"
    PLANO ||--o{ ASSINATURA : "é do"

    AREA {
        int Cd_Area PK
        varchar(30) Nm_Area UK
        varchar(200) Ds_Area
    }

    PLANO {
        int Cd_Plano PK
        varchar(20) Nm_Plano UK
        decimal Vl_Mensal "DECIMAL(10,2)"
        int Qt_Max_Servicos "NULL = ilimitado"
        int Qt_Max_Pedidos_Mes "NULL = ilimitado"
    }

    PRESTADORA {
        int Cd_Prestadora PK
        char(14) CNPJ UK
        varchar(100) Nm_Prestadora
        varchar(100) Email UK
        varchar(300) Ds_Prestadora
        varchar(60) Ds_Categoria
        datetime Dt_Cadastro
    }

    PRESTADORA_AREA {
        int Cd_Prestadora PK, FK
        int Cd_Area PK, FK
    }

    SERVICO {
        int Cd_Servico PK
        int Cd_Prestadora FK
        varchar(100) Nm_Servico
        varchar(10) Tp_Servico "Avulso ou Pacote"
        decimal Vl_Servico "DECIMAL(10,2) - NULL = sob consulta"
        varchar(300) Ds_Servico
    }

    CLIENTE {
        int Cd_Cliente PK
        varchar(14) CPF_CNPJ UK
        varchar(100) Nm_Cliente
        varchar(100) Nm_Empresa "NULL = gestor autonomo"
        varchar(100) Email UK
        datetime Dt_Cadastro
    }

    PEDIDO_CONTATO {
        int Cd_Pedido PK
        int Cd_Prestadora FK
        int Cd_Servico FK "NULL = pedido geral"
        int Cd_Cliente FK "NULL = sem cadastro"
        varchar(100) Nm_Solicitante
        varchar(100) Nm_Empresa_Solicitante
        varchar(100) Email
        varchar(500) Ds_Mensagem
        datetime Dt_Pedido
        varchar(12) St_Pedido "Novo, Respondido ou Encerrado"
    }

    ASSINATURA {
        int Cd_Assinatura PK
        int Cd_Prestadora FK
        int Cd_Plano FK
        date Dt_Inicio
        date Dt_Fim "NULL = vigente"
    }
```

**Símbolos das ligações:**

| Símbolo | Significado |
|---|---|
| `\|\|` | exatamente um |
| `\|o` | zero ou um |
| `o{` | zero ou muitos |
| `\|{` | um ou muitos |
