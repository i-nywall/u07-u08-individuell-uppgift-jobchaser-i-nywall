# Teori / reflektionsfrågor

## Hur och varför uppstod React?

React uppstod för att göra det enklare att skapa dynamiska och responsiva användargränssnitt.
React skapades av utvecklare på Facebook då det blev väldigt komplext med de vanliga metoderna för att manipulera DOM.

## Vad är JSX?

JSX är en extension på javascript som lägger till ny syntax.
JSX gör det möjligt att skriva html i javascript.
JSX används främst för att skapa komponenter där logiken och markupen hamnar i samma fil.
Det blir lättare att jobba med än att all markup ligger i en fil och all logiken för alla komponenter ligger i en annan fil.

## Vad är en komponent i React?

En komponent är en byggsten för ditt UI.
Du kan skapa ett flertal komponenter som återanvänds på olika delar av sidan.
I grunden är det funktioner som returnerar JSX.
Du kan därmet skicka med funktionsargument ,eller props, som ändrar hur komponenten renderas eller fungerar.

## Vad är props och hur används de?

Props är ett sätt att skicka data till komponenter. De används som HTML-attribut men kan ta imot alla typer av javascript-data.
Props är det som gör det möjligt att återanvända komponenter eftersom utan det så är det svårt att göra så att komponenter fungerar på olika sätt.

## Vad menas med "one-way data flow" i React?

Komponenter kan skicka data till andra komponenter. Detta sker genom props.
En parent komponent har koll på sina barn och kan specificera vilken data som ska skickas till barnen.
Barnen däremot har inte koll på sina parents.
Detta innebär att en parent kan skicka data till en child men inte vice versa.
Data flöder darför alltid ned i komponentträdet.
Detta liknar hur funktioner fungerar i javascript.

## Vad är ett komponentträd? Rita ett och hur datan går genom komponenterna.

Jag har ritat upp ett komponentträd för en enkel variation av det här projektet.
![Component Tree](./assets/week-05-component-tree.png)

Man kan se att `<App/>` innehåller både `<Search/>` och `<JobList/>`.
`<App/>` innehåller state som skickas till `<Search/>`. jobben filtreras i app innan de skickas till `<JobList/>`. Varje Jobb renderas i sin egen `<Job/>` komponent.

## Hur kan man använda konditionell rendering i React?

I det enklaste fall kan man använda en ternary operator för att rendera olika JSX-baserat på en condition.

```jsx
{
  condition ? <Component /> : <OtherComponent />;
}
```

Om Inget annat ska visas så kan man använda en logisk operator istället.

```jsx
{
  condition && <Component />;
}
```

OBS! att condition måste vara en boolean, annars kan det dyka upp i DOM:en

## Vad menas med en återanvändbar komponent?

En återanvändbar komponent är en komponent som är gjord för att användas på flera platser i applikationen.
De tar ofta emot props och kan ha egna state.

## Vad är React Fragment (</>)?

JSX funktioner kan bara returnera ett element. Detta fungerar oftast bra men om man vill returnera flera element måste man använda en fragment.

```tsx
<>
  <p>Hello</p>
  <p>World</p>
</>
```

React Fragment är reacts verision av DocumentFragment.
När du sätter en fragment som barn till en parent så kommer fragmentet inte att dyka upp i DOM:en, fragmentens barn hamnar direkt under parenten.
