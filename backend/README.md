# Backend - Projekt Egzaminacyjny

Backend aplikacji oparty na JSON Server (auth).

## Wymagania

- **Node.js** w wersji 18.x lub wyższej
- **npm** w wersji 9.x lub wyższej (lub **yarn** w wersji 1.22+)

## Zależności

Projekt wykorzystuje następujące pakiety npm:

### Główne zależności

- **json-server** (^0.17.4) - Serwer REST API oparty na pliku JSON
- **json-server-auth** (^2.1.0) - Middleware do autentykacji użytkowników

## Instalacja

1. Zainstaluj zależności projektu:

```bash
npm install
```

To polecenie zainstaluje wszystkie wymagane pakiety wymienione w `package.json`.

## Uruchomienie

1. Upewnij się, że plik `db.json` istnieje w katalogu backend (zawiera dane początkowe).

2. Uruchom serwer:

```bash
node server.js
```

Lub alternatywnie:

```bash
npm start
```

3. Serwer będzie dostępny pod adresem: `http://localhost:3000`

## Konfiguracja

### Port

Domyślnie serwer działa na porcie **3000**. Aby zmienić port, edytuj plik `server.js`:

```javascript
app.listen(3000, () => {
  console.log("Backend działa na porcie 3000.")
})
```

### Baza danych

Dane są przechowywane w pliku `db.json`. Struktura danych:

- **users** - użytkownicy systemu
- **listings** - ogłoszenia/listingi

### Autentykacja

Projekt wykorzystuje `json-server-auth` do zarządzania autentykacją:

- **users**: 640 (6 - odczyt dla wszystkich, 4 - zapis dla właściciela, 0 - brak dostępu dla innych)
- **listings**: 664 (6 - odczyt dla wszystkich, 6 - zapis dla wszystkich, 4 - usuwanie dla właściciela)

## Endpointy API

Po uruchomieniu serwera dostępne są standardowe endpointy JSON Server:

- `GET /users` - lista użytkowników
- `POST /register` - rejestracja nowego użytkownika
- `POST /login` - logowanie użytkownika
- `GET /listings` - lista ogłoszeń
- `POST /listings` - utworzenie nowego ogłoszenia
- `PUT /listings/:id` - aktualizacja ogłoszenia
- `DELETE /listings/:id` - usunięcie ogłoszenia

## Inicjalizacja z przykładowymi danymi

Plik `db.json` zawiera przykładowe dane do testowania aplikacji.

## Rozwiązywanie problemów

### Port już zajęty

Jeśli port 3000 jest już zajęty, zmień numer portu w pliku `server.js`.

### Błąd instalacji zależności

Upewnij się, że masz zainstalowany Node.js w wersji 18 lub nowszej:

```bash
node --version
```

### Problem z uwierzytelnianiem

Sprawdź, czy middleware `json-server-auth` jest poprawnie skonfigurowany w `server.js`.
