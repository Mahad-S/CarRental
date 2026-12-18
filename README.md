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

## Steg 4 – Använd systemet
1. Lägg till en bil (Bilmärke, model, pris, kategori 1, 2 eller 3)
 2. Klicka på [Add Car]
3. Skrolla till "Our Available" under den ser du bilen du skapat.
4. Klicka [Book Now] och skrolla längst ner i sidan!
5. Skriv in Ditt namn + datum du vill hyra bilen från och till.
6. Nu ser du din booking under "Our Bookings".

   Du kan delete, edit eller lägga till mer om du vill testa.



För att avsluta Kör sedan i terminalen:

```bash
docker compose down
```


