# Teori / reflektionsfrågor v07

## Vad menas med routing i en webapp?

Routing betyder att man använder sig av URL:en för att bestämma vad som ska visas på skärmen.
En "router" styr vilka paths som finns och vad som ska visas på dem.

## Vad är fördelar / nackdelar med kodbaserad routing vs. filbaserad?

Filbaserad routing har fördelen att det är väldigt lätt att se vilka paths som finns och du får en komponent där grattis.
Vill man återskapa det med kodbaserad routing så kanske man skapar en komponent per view och importerar den till routen.
Detta leder dock till extra kod för samma resultat.
Med kodbaserad routing så kan du dock väldigt enkelt beskriva dynamiska paths.
I filbaserad routing kan det kännas lite mer komplicerat då man måste använda speciella namn på filerna.

## Vad är fördelarna med att använda React Hook Form?

React Hook Form gör det enklare att validera och hantera formulär i React.

## Vad är syftet med Context API?

Context API används för att dela data mellan komponenter utan att passa props.
Det kan antingen vara för att göra data globalt eller för att göra komponenter mer portabla.

## Vilket problem med props löser Context?

Ibland måste props passas ned genom flera komponenter för att nå den som ska använda den.
Det är vanligt vid komponenter som är mer fristående.
En theme switcher tillexempel, kan vara placerad lite var som helst i appen, men eftersom det den styr är globalt så skulle man behöva skicka ned det state via props ifrån allra högst upp i appen.
Vill man flytta på den så ändrar man inte bara i den komponenten den är lagd i utan även alla komponenter längre upp i trädet, samma till ditt du flyttar den.
Detta kallas prop-drilling, du passar samma prop igenom flera komponenter för att nå en specifik komponent utan att använda eller ändra den på vägen.
Det blir svårt att hantera.
Context gör det möjligt att dela data utan att passa props.
Du skapar en provider för contexet, det kan ligga högst upp och vara globalt eller längre ned i komponent trädet.
