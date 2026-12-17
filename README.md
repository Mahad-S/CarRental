# Så kör du Car Rental System

## Förutsättningar
- Git installerat.
- Docker Desktop installerat och igång.

## Steg 1 – Klona projektet
Öppna en terminal och kör:

```bash
git clone https://github.com/Mahad-S/Car-Service.git
```

Gå sedan in i projektmappen:

```bash
cd CarRental
```

## Steg 2 – Starta projektet
Kör följande kommando:

```bash
docker compose up --build
```
Eller kör scriptet start.bat

Vänta tills Docker har byggt och startat alla tjänster.
Kan ta några minuter först gången!
## Steg 3 – Öppna systemet
Öppna webbläsaren och gå till:

http://localhost:5173

## Steg 4 – Stäng av projektet
Gå tillbaka till terminalen och tryck `Ctrl + C`.

Kör sedan:

```bash
docker compose down
```

**Observera:** Första uppstarten kan ta några minuter eftersom Docker behöver ladda ner och bygga projektets beroenden.
