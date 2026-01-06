# Frontend - PetSitter

Aplikacja frontendowa napisana w Angular 20+ do zarządzania ogłoszeniami dotyczącymi opieki nad zwierzętami.

## Wymagania środowiskowe

### Wymagane oprogramowanie:
- **Node.js** w wersji 18.x lub wyższej
- **npm** w wersji 9.x lub wyższej (lub **yarn** w wersji 1.22+)
- **Angular CLI** w wersji 20.3.8 lub wyższej

### Sprawdzenie wersji:
```bash
node --version    # Powinno zwrócić v18.x lub wyższe
npm --version     # Powinno zwrócić 9.x lub wyższe
```

## Instalacja zależności

Przed uruchomieniem aplikacji należy zainstalować wszystkie wymagane zależności:

```bash
npm install
```

Lub jeśli używasz yarn:
```bash
yarn install
```

## Uruchomienie aplikacji

### Tryb deweloperski

Aby uruchomić serwer deweloperski, wykonaj:

```bash
ng serve
```

Lub:

```bash
npm start
```

Aplikacja będzie dostępna pod adresem: `http://localhost:4200/`

Aplikacja automatycznie przeładuje się po wprowadzeniu zmian w plikach źródłowych.

### Uruchomienie z określonym portem

```bash
ng serve --port 4200
```

## Budowanie aplikacji

### Budowanie produkcyjne

```bash
ng build
```

Lub:

```bash
npm run build
```

Zbudowane pliki znajdą się w katalogu `dist/`. Produkcyjna wersja jest zoptymalizowana pod kątem wydajności.

### Budowanie w trybie deweloperskim

```bash
ng build --configuration development
```

## Uruchomienie testów

### Testy jednostkowe

```bash
ng test
```

Lub:

```bash
npm test
```

### Linting

```bash
npm run lint
```

### Stylelint (SCSS)

```bash
npm run lintstyle
```

## Struktura projektu

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/      # Komponenty aplikacji
│   │   ├── services/        # Serwisy (API, auth, toast)
│   │   ├── interfaces/      # Interfejsy TypeScript
│   │   ├── guards/          # Route guards
│   │   └── interceptors/    # HTTP interceptors
│   └── main.ts             # Punkt wejścia aplikacji
├── public/                  # Pliki statyczne
├── angular.json             # Konfiguracja Angular
├── package.json             # Zależności projektu
└── tsconfig.json            # Konfiguracja TypeScript
```

## Główne zależności

- **@angular/core**: ^20.3.0 - Framework Angular
- **@angular/material**: ^20.2.14 - Komponenty UI Material Design
- **rxjs**: ~7.8.0 - Biblioteka reaktywna
- **@angular/forms**: ^20.3.0 - Reactive Forms

## Konfiguracja

Aplikacja wymaga działającego backendu na porcie 3000. Upewnij się, że backend jest uruchomiony przed startem frontendu.

URL API backendu: `http://localhost:3000`

## Dodatkowe informacje

Aplikacja wykorzystuje:
- Standalone components (Angular 20+)
- Reactive Forms z pełnym typowaniem
- RxJS do zarządzania strumieniami danych
- Angular Material do komponentów UI
- SCSS do stylowania

## Rozwiązywanie problemów

### Błędy podczas instalacji
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port już zajęty
```bash
ng serve --port 4201
```

### Problemy z cache
```bash
ng cache clean
```
