# Bestrafung App MVP

React-, TypeScript-, Vite- und Tailwind-MVP fuer eine mobile-first Selbstmotivations- und Disziplin-App. Es wird keine echte Zahlung ausgefuehrt; die Spendenvorbereitung wird lokal simuliert.

## Fehlende Voraussetzung in dieser Umgebung

Auf diesem Rechner wurden `node`, `npm`, `pnpm` und `yarn` nicht gefunden. Fuer diesen Stack brauchst du lokal:

- Node.js 20 oder neuer, empfohlen die aktuelle LTS-Version
- npm, wird mit Node.js installiert

## Lokal starten

```powershell
cd "C:\Users\Patrick Stiebeling\OneDrive\Documents\VS-Code\Bestrafung-App"
npm install
npm run dev
```

Danach die von Vite angezeigte lokale URL oeffnen, meist `http://localhost:5173/`.

## Pruefen und bauen

```powershell
npm run typecheck
npm run build
npm run preview
```

## Empfaenger bearbeiten

Die lokal gepflegte Empfaengerliste liegt in:

```text
src/config/recipients.ts
```

Dort koennen `id`, `name`, `description`, `iban`, `shortName` und Akzentfarbe angepasst werden. Die IBANs sind aktuell bewusst Platzhalter.

## Payment-Integration spaeter

Aktuell wird keine echte Zahlung ausgefuehrt. Die Simulation liegt in:

```text
src/services/paymentService.ts
```

Spaeter kann dort eine echte Implementierung hinter demselben `PaymentService`-Interface angebunden werden, zum Beispiel Apple Pay oder ein Payment Service Provider.
