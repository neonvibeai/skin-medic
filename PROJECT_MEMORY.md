# PROJECT_MEMORY.md — Skin Medic Skin Care

## 1. Stack i środowisko
- **Framework:** Next.js 16 (App Router, Turbopack, `cacheComponents: true`), React, TypeScript, Tailwind CSS v4.
- **Hosting:** Vercel (`https://skinmedicskincare.com`, repo `neonvibeai/skin-medic`, gałąź `main`).
- **Język strony i panelu:** angielski (pisownia brytyjska).

## 2. Struktura podstron (`src/app/`)
- `/` (`page.tsx`, `HomeClient.tsx`) — strona główna (Hero + `Carousel3D`, sekcja powitalna/Roslyn Bolton, `ParallaxBanner`, zabiegi, produkty ZO/Obagi/Most Loved, konsultacje wideo).
- `/shop` (`ShopClient.tsx`) & `/shop/[slug]` (`ProductDetailClient.tsx`) — katalog 65 produktów (SSR + filtrowanie po stronie klienta).
- `/brands/zo-skin-health` & `/brands/obagi-medical` — dedykowane strony marek.
- `/treatments` (`TreatmentsClient.tsx`) & `/treatments/[slug]` (`TreatmentDetailClient.tsx`) — 9 zabiegów klinicznych z cennikami i FAQ.
- `/about`, `/consultation`, `/contact`, `/how-it-works`, `/faq`, `/privacy`, `/terms`, `/cookies`.
- `/admin` (`AdminClient.tsx`, `noindex, nofollow`) — panel dla Roslyn Bolton (edycja tekstów, zdjęć/karuzeli, produktów i zabiegów).
- `/robots.ts`, `/sitemap.ts` — indeksacja i mapa strony.

## 3. Kluczowe komponenty, dane i biblioteki
- `src/components/`: `Navbar.tsx`, `Footer.tsx`, `Carousel3D.tsx`, `ParallaxBanner.tsx`, `ProductCard.tsx`, `ProductModal.tsx`, `ConsultationModal.tsx`, `TreatmentContactSection.tsx`, `WhatsAppButton.tsx`, `JsonLd.tsx`.
- `src/context/ConsultationContext.tsx` — globalny stan modala rezerwacji konsultacji.
- `src/data/`: `siteContent.json` (teksty, zdjęcia, slajdy Hero z `/admin`), `products.json` (65 produktów), `treatments.json` (9 zabiegów), `faqs.json`, `filters.json`, `siteData.ts` (`CLINIC_INFO`, `REVIEWS`).
- `src/lib/`: `siteConfig.ts` (`SITE_URL`), `seo.ts`, `productName.ts`, `adminAuth.ts`, `adminStorage.ts`.

## 4. Działające integracje i zmienne środowiskowe (tylko nazwy)
- **Konsultacje / kontakt:** formularze przez `ConsultationModal` / `/consultation` / `/contact` oraz bezpośredni link WhatsApp (`CLINIC_INFO.whatsappUrl`). Brak aktywnego backendu Resend ani zewnętrznej bazy danych/płatności — dane katalogu i treści są w plikach JSON w `src/data/`.
- **Panel `/admin` (`src/app/api/admin/*`):** `auth`, `content`, `products`, `treatments`, `upload`. Lokalnie zapisuje do `src/data/*.json` i `public/images/uploads/*`, a na Vercel przez GitHub Contents API (auto-rebuild).
- **Zmienne środowiskowe:** `NEXT_PUBLIC_SITE_URL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH`, `VERCEL`, `VERCEL_ENV`.

## 5. Ustalenia projektowe i reguły pracy
- **Zasada nadrzędna:** Ignoruj stare pomysły, pracuj wyłącznie na obecnym kodzie. Nie uruchamiaj `npm run build` ani `git push` po drobnych poprawkach wizualnych — sprawdzam zmiany na żywo przez `npm run dev`.
- Nie zmieniaj cen, nazw handlowych produktów (`Daily Power Defense`, `ELASTIderm Facial Moisturizer`, `Hydrate Facial Moisturizer`), zdjęć, ocen ani danych kontaktowych Roslyn Bolton bez wyraźnej prośby.
- Nie używaj `export const dynamic = 'force-dynamic'` (włączone `cacheComponents: true`).
- Zachowuj brytyjską pisownię, twarde spacje (`\u00A0`) przy jednostkach i `ZO Skin Health`, oraz spójne adresy URL (`/shop/[slug]`, `/treatments/[slug]`).
