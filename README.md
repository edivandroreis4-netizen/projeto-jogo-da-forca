# Jogo da Forca — Node.js

Jogo da forca executado no terminal e organizado em módulos ES.

## Melhorias desta versão

- Comparação sem diferenciar maiúsculas, minúsculas ou acentos.
- Bloqueio de letras repetidas sem consumir tentativa.
- Validação de entrada.
- Lista de frutas sem duplicidades.
- Desenho da forca no terminal.
- Palavra completa exibida no final da partida.
- Opção de jogar novamente.
- Limite de erros configurável.
- Funções reutilizáveis e testes automatizados.
- Scripts `start`, `dev` e `test`.

## Requisitos

- Node.js 18 ou superior.
- npm.

## Instalação

```bash
npm install
```

## Executar

```bash
npm start
```

Também é possível executar diretamente:

```bash
node index.js
```

## Modo de desenvolvimento

Reinicia automaticamente quando um arquivo é alterado:

```bash
npm run dev
```

## Testes

```bash
npm test
```

## Estrutura

```text
projeto-jogo-da-forca-melhorado/
├── tests/
│   └── funcoes.test.js
├── .gitignore
├── dados.js
├── funcoes.js
├── index.js
├── package.json
└── README.md
```
