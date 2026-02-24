# Teori / reflektionsfrågor v06

## Vad är lokalt state i React? Vad är syftet med Hook:en `useState`?

I react så jobbar man deklarativt, du beskriver komponentens olika tillstånd och hur de ska se ut, detta är state.
När state ändras så uppdateras komponenten och visas utifrån det nya tillståndet.
`useState` används för att få komponenten att komma ihåg något mellan renderings, t.ex. om en knapp är aktiverad eller inte.
Varje komponent har sitt eget state, om samma komponent används flera gånger så kommer varje instans ha sitt eget state.

## Vad är skillnaden mellan state och props?

Props är data som skickas till en komponent från den överliggande komponenten, props styrs av parent komponenten.
State är privat data för komponenten, den styrs av komponenten själv. Parentkomponenten kan inte ändra på state i komponenten.

## Vad menas med en kontrollerad komponent?

När det viktiga i en komponent styrs utav props så säger man att komponenten är kontrollerad.
Detta eftersom det är parent som styr hur komponenten fungerar och vad den ska visa.
Okontrollerade komponenter är lättare att använda men är inte flexibla.
Det går alltid att refaktorisera till en kontrollerad komponent så det kan vara bra att börja med en okontrollerad komponent om man inte vet hur man ska använda komponenten.

## Vad är en callback handler i React-sammanhang?

TODO: answer this, i can't find anything about it

## Skissa och förklara komponentträdet och hur data går genom komponenterna.

## Vad menas med "lifting state up"?

Eftersom React har one-way data flow så går det inte att skicka data till förälder eller till syskon komponenter.

Lifting state up innebär att man flyttar state upp i komponentträdet för att kunna dela data mellan komponenterna.

Istället för useState så tar komponenten imot props. Parent komponenten blir den som använder `useState` och skickar det som props till barnkomponenterna.

## Vad är en side-effect (sidoeffekt) och vad är syftet med `useEffect`?

I react så skriver man primärt renderings logik.
Koden för detta måste vara `pure`, de ska bara räkna ut något och returnera det.
När man fetchar data från en server eller startar en timer så kör man kod som gör annat än att bara räkna ut ett värde.
Dessa funktioner beskrivs ha side effects.
`useEffect` är en hook som används för att hantera side effects i React.
Den är primärt till för side effects som uppstår på grund av renderingen av komponenten.
Vill man fetcha data så fort en komponent renderas första gången så måste man använda `useEffect`.

## Vad är syftet med dependency-arrayen i `useEffect`?

Dependency-arrayen används för att kontrollera när `useEffect` ska köras.
I den lägger man i alla "reactiva" variabler som används i funktionen som ska köras.
Om dessa ändras så kommer funktionen att köras igen.
Använder du inga reaktiva variabler så kan du ge den en tom array `[]`.
Då kommer `useEffect` att köras en gång när komponenten renderas första gången.
Om du inte ger den något värde alls så kommer funktionen att köras varje gång komponenten renderas.
Det är därför viktigt att ge den exakt de variabler som används i funktionen som ska köras.
