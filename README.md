---
author: Lektion 3
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 3

## Agenda

1. Frågor och repetition
2. Tips till ny klass
3. Genomgång av övningar
4. Mer om states och lifecycles
5. Quiz frågor
6. Övning med handledning

---

# Fråga

Rekommenderar/avråder du inline styling i vårt fall med kursens uppgifter? Föredrar du att vi håller css stylingen separat, eller är det okej (kanske till och med föredraget) att vi mixar lite? 

# Svar

Testa gärna olika sätt och ser vad ni föredrar. 

---

# Fråga

Vad för komponentbibliotek finns? Kommer vi gemensamt att gå igenom några stycken, eller är detta något man får utforska på egen hand? Kan du rekommendera några bibliotek, eller hänvisa till några bra?

# Svar

Det finns många, här är några exempel:
- ShadCN
- Ant Design
- Grommet
- Material UI

Vi kommer att gå igenom en av dem senare i kursen.

---

# Fråga

Är det tillåtet att använda ett komponentbibliotek i gruppuppgiften?

# Svar

Det får ni gärna göra!

---

# Quiz frågor

1. Vad är states till för?
2. Vad gör alla delar: `const [name, setName] = useState('')`?
3. Vad måste göras för att uppdatera objekt-state?
4. Varför måste det göras (fråga 3)?
5. Vad gör `useEffect`?
6. Hur kan man köra en funktion när en komponent "laddas ut"?

---

# Quiz svar

1. Hantera dynamiska variabler som uppdateras visuellt vid ändring
2.
    - `const` deklarerar en eller flera konstanter (variabler)
    - `[name, setName]` använder destructuring för att få ut två värden från en array
    - `name` en variabel som representerar själv "state:n"
    - `setName` en funktion som används för att modifiera state:n
    - `useState('')` skapar state:n med ett startvärde av `''` (tom sträng)
3. Objektet måste kopieras och sedan ändras med `{...object, new: value}` syntax
4. setState funktioner tar endast emot nya objekt (samma gamla objekt kan inte ändras)
5. Kör en funktion (för en komponent) när komponenten laddas in
6. Returnera en funktion från `useEffect`, såhär: `useEffect(() => { return () => {}; }, [])`
