# Biblioteca Digital

Aplicação web de uma biblioteca: o usuário explora um catálogo de livros, filtra por gênero, empresta e devolve livros, consulta a disponibilidade, faz uma reserva e acompanha as últimas atividades. Trabalho 02 da disciplina PTAC (IFMS Campus Nova Andradina).

**Autor:** João Vitor Viana Segobia Cruz

## Tecnologias

- React 18
- Vite
- Tailwind CSS v4 (plugin `@tailwindcss/vite`)
- shadcn/ui (componentes `Button`, `Input` e `Card`)

## Como rodar

É preciso ter o Node.js instalado (versão 20.19 ou superior, ou 22.12 ou superior).

```bash
git clone https://github.com/Scorpion2018JV/Biblioteca_Digital_PTAC.git
cd Biblioteca_Digital_PTAC
npm install
npm run dev
```

Depois, abra o endereço que aparece no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção: `npm run build`.

## Funcionalidades

| Requisito | O que foi feito | Onde está |
|---|---|---|
| RF1 — Estrutura e dados separados | Os 15 livros ficam em um arquivo próprio e a interface é dividida em componentes | `src/data/books.js`, `src/components/` |
| RF2 — Layout responsivo | 1 coluna no celular, 2 no tablet e 3 no desktop; cabeçalho e rodapé se adaptam | `BookGrid.jsx`, `Header.jsx`, `Footer.jsx` |
| RF3 — Catálogo e filtro por gênero | Botões de gênero com o ativo destacado (`aria-pressed`) e mensagem quando nada é encontrado | `FilterBar.jsx`, `App.jsx` |
| RF4 — Empréstimos com contador | Emprestar, devolver e `Empréstimos (n)` no cabeçalho; livro indisponível ou já emprestado fica com o botão desabilitado | `App.jsx`, `BookCard.jsx`, `LoanPanel.jsx` |
| RF5 — Formulário de reserva | Campos controlados, mensagem de erro e mensagem de sucesso | `ReservationForm.jsx` |
| RF6 — Dark mode e shadcn/ui | Botão de tema com a classe `dark` no elemento raiz | `App.jsx`, `index.css` |
| RF7 — Consulta de disponibilidade | "Consultando..." e depois o resultado, usando `Promise` e `setTimeout` | `App.jsx`, `BookCard.jsx` |
| RF8 — Painel de atividade | Event Bus (Observer) com `subscribe` e `emit`, e `useEffect` com cleanup | `eventBus.js`, `ActivityPanel.jsx` |

Também foram feitos dois extras: busca por título ou autor (combinada com o filtro de gênero) e contador de empréstimos por gênero no cabeçalho.

## Estrutura de pastas

```text
src/
  App.jsx                  # estados principais e funções de ação
  main.jsx                 # ponto de entrada
  index.css                # Tailwind, shadcn e variante dark
  data/books.js            # catálogo de livros e lista de gêneros
  lib/eventBus.js          # event bus (Observer)
  lib/utils.js             # função cn do shadcn
  components/
    Header.jsx             # título, tema e contadores
    FilterBar.jsx          # busca e botões de gênero
    BookGrid.jsx           # grade de livros
    BookCard.jsx           # card de um livro
    LoanPanel.jsx          # livros emprestados
    ReservationForm.jsx    # formulário de reserva
    ActivityPanel.jsx      # painel de atividades recentes
    Footer.jsx             # rodapé
    ui/                    # Button, Input e Card (shadcn/ui)
```

## Decisões técnicas

- **Estado elevado (lifting state up).** Os estados ficam no `App` (gênero ativo, texto da busca, empréstimos, consulta em andamento, tema). Os componentes filhos só recebem valores e funções por props.
- **Estado mínimo, sem redundância.** O catálogo `books` é uma constante e nunca é alterado. O estado `loans` guarda apenas os **ids** dos livros emprestados. Tudo o que pode ser calculado é calculado a cada renderização: a lista de livros emprestados, o contador `Empréstimos (n)`, os livros filtrados e os contadores por gênero. Assim a mesma informação não fica guardada em dois lugares.
- **Atualizações sem mutar o estado.** Emprestar usa `[...currentLoans, bookId]` e devolver usa `filter`, sempre criando um novo array.
- **`key` estável.** Livros usam o `id` do livro e as atividades usam o `id` do evento, nunca o índice do array.
- **Formulário controlado.** Nome e e-mail ficam em estados, o envio é validado em `onSubmit` e o erro some quando o usuário volta a digitar. O formulário usa `noValidate` para que a mensagem mostrada seja a do projeto, e não a do navegador.
- **Dark mode.** A classe `dark` é adicionada ao elemento `<main>`, que envolve toda a aplicação. No Tailwind v4 o `dark:` usa por padrão a preferência do sistema, por isso o `index.css` declara `@custom-variant dark (&:is(.dark *));`, o que faz o `dark:` valer para os descendentes da classe `dark`.
- **shadcn/ui.** `Button` (ações e filtros), `Input` (busca e formulário) e `Card` (livros e empréstimos).
- **Consulta de disponibilidade.** Enquanto a consulta roda, os botões de consulta ficam desabilitados e o botão do livro mostra "Consultando...". O resultado aparece no próprio card.
- **Sem persistência.** Os dados não são salvos no navegador; ao recarregar a página, os empréstimos são perdidos (comportamento esperado neste trabalho).

## RF7 — Qual aparece primeiro no console?

Considere este código:

```js
console.log('sincrono')

setTimeout(() => {
  console.log('macrotask')
}, 0)

Promise.resolve().then(() => {
  console.log('microtask')
})
```

Saída (executado no Node.js):

```text
sincrono
microtask
macrotask
```

**Resposta:** aparece primeiro o `console.log('sincrono')`, depois o `console.log('microtask')` e por último o `console.log('macrotask')`.

**Por quê?**

1. O JavaScript executa uma coisa de cada vez, na **call stack** (pilha de execução). O `console.log('sincrono')` é código síncrono: roda na hora, na própria call stack, antes de qualquer outra coisa.
2. O `setTimeout` não executa o callback imediatamente. O callback vai para a fila de **macrotasks** e só roda quando o tempo acaba **e** a call stack está vazia. Isso vale mesmo com tempo `0`.
3. O `Promise.then` coloca o callback na fila de **microtasks**.
4. Quando a call stack esvazia, o event loop esvazia **toda** a fila de microtasks primeiro e só depois pega a próxima macrotask. Por isso o `microtask` aparece antes do `macrotask`, mesmo o `setTimeout` estando escrito antes no código.

A ordem é sempre: **síncrono, depois microtask, depois macrotask.**

**Como isso aparece no app.** Ao clicar em "Consultar disponibilidade", o `setCheckingBookId` roda de forma síncrona e o botão mostra "Consultando...". O `setTimeout` agenda uma macrotask para daqui a 1,5 segundo. Quando ela roda, chama `resolve`, e o `.then` entra na fila de microtasks e executa logo em seguida, mostrando o resultado no card. Por isso a ordem é previsível: primeiro o estado de carregamento e depois o resultado.

## Diagrama do Observer

O painel de atividade não recebe nada por props. Quem faz uma ação **publica** um evento no event bus (`eventBus.js`), e o painel, que está **inscrito**, é avisado.

```mermaid
sequenceDiagram
    participant App as App (publicador)
    participant Bus as eventBus.js
    participant Panel as ActivityPanel (observador)

    Panel->>Bus: subscribe(listener) dentro do useEffect
    Note over App,Panel: o usuário empresta um livro
    App->>Bus: emit(event)
    Bus->>Panel: listener(event)
    Panel->>Panel: setActivities guarda o evento (máximo 5)
    Note over Panel,Bus: o painel é desmontado
    Panel->>Bus: unsubscribe() no cleanup do useEffect
```

| Papel no Observer | Quem é no projeto | O que faz |
|---|---|---|
| Publicador (quem emite) | `App.jsx` e as ações (emprestar, devolver, filtrar, consultar, reservar) | Chama `emit(event)` com `type` e `message` |
| Canal | `src/lib/eventBus.js` | Guarda a lista de `listeners`; `subscribe` adiciona e devolve o `unsubscribe`; `emit` avisa todos e dá um `id` a cada evento |
| Observador (quem escuta) | `ActivityPanel.jsx` | Se inscreve no `useEffect` (com `[]`) e cancela a inscrição no cleanup |

Eventos registrados: empréstimo, devolução, filtro aplicado, consulta concluída e reserva realizada. O painel começa vazio e mostra as 5 atividades mais recentes.

## Capturas de tela

### Desktop

![Tela em desktop](docs/desktop.png)

### Celular

![Tela no celular](docs/mobile.png)

### Tema escuro

![Tela com tema escuro](docs/tema-escuro.png)

## Histórico de commits

1. Initial commit
2. chore: create React project with Vite
3. chore: configure shadcn/ui components
4. feat: implement book catalog and genre filter
5. feat: implement book loans and returns
6. feat: add reservation form and activity event system
7. refactor: review and document application components
8. feat: add book search, footer and genre loan counters
9. style: add header and book catalog styling
10. style: redesign application layout and expand book catalog
11. chore: move project to repository root
12. chore: use React 18 and remove React Compiler
13. refactor: store loans as ids, show availability result in card, rename publish to emit
14. feat: genre filter with buttons and aria-pressed
15. feat: responsive header and footer with opening hours
16. fix: form validation messages and stable keys in activity panel