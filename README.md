# FORMPEAK — Custom Sportswear Configurator

> Professioneller Online-Konfigurator für individuelle Sportbekleidung.  
> Technologie-Stack: Vanilla HTML/CSS/JS + Fabric.js + Supabase

---

## 📁 Projektstruktur

```
formpeak/
├── index.html              ← Startseite (Landing Page)
├── configurator.html       ← Produkt-Konfigurator (Hauptfeature)
├── account.html            ← Login / Registrierung / Dashboard
├── order-summary.html      ← Bestellübersicht & Druckdatei für Händler
├── about.html              ← Über uns
├── contact.html            ← Kontaktseite mit Formular
│
├── css/
│   ├── main.css            ← Globale Styles (Nav, Footer, Buttons, Tokens)
│   └── configurator.css    ← Konfigurator-spezifische Styles
│
└── js/
    ├── supabase-client.js  ← Supabase-Stub (hier Keys eintragen!)
    ├── main.js             ← Globale UI (Nav, Toast, Scroll, Animationen)
    ├── auth.js             ← Login / Registrierung / Session
    └── configurator.js     ← Canvas-Konfigurator (Fabric.js)
```

---

## 🚀 Schnellstart

### 1. Repository aufsetzen

```bash
# Neues GitHub Repo erstellen, dann:
git init
git add .
git commit -m "🚀 Initial FORMPEAK commit"
git remote add origin https://github.com/DEIN-USER/formpeak.git
git push -u origin main
```

### 2. GitHub Pages aktivieren (kostenlos hosten)

1. GitHub Repo → **Settings** → **Pages**
2. Source: `main` Branch → `/root`
3. Fertig — deine Seite ist live unter `https://DEIN-USER.github.io/formpeak/`

---

## 🔌 Supabase einrichten

### A) Supabase Projekt erstellen

1. Gehe auf [supabase.com](https://supabase.com) → New Project
2. Kopiere **Project URL** und **anon public key** aus:  
   `Settings → API`

### B) Keys in `js/supabase-client.js` eintragen

```javascript
// Zeile 10-11 in supabase-client.js:
const SUPABASE_URL  = 'https://DEIN-PROJEKT-ID.supabase.co';  // ← hier eintragen
const SUPABASE_ANON = 'DEIN-ANON-PUBLIC-KEY';                  // ← hier eintragen
```

Dann **Zeile 16-17 auskommentieren**:

```javascript
const { createClient } = supabase;
const sb = createClient(SUPABASE_URL, SUPABASE_ANON);
```

Und den **Stub-Client (Zeilen 20–80) entfernen oder auskommentieren**.

Außerdem im `<head>` von jeder HTML-Datei das Supabase CDN einbinden:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

### C) Datenbank-Tabellen anlegen

Führe dieses SQL im Supabase **SQL Editor** aus:

```sql
-- Benutzerprofile
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  company TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Trigger: Profil automatisch bei Registrierung erstellen
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, company)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'company'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Bestellungen
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  status TEXT DEFAULT 'draft',
  total_price NUMERIC(10,2),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Bestellpositionen
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_type TEXT NOT NULL,
  view_front JSONB,
  view_back JSONB,
  view_side JSONB,
  colors JSONB,
  sizes JSONB,
  quantity INT DEFAULT 1,
  unit_price NUMERIC(10,2),
  design_preview_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Gespeicherte Designs
CREATE TABLE saved_designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  name TEXT NOT NULL,
  product_type TEXT,
  config JSONB,
  preview_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Kontaktanfragen
CREATE TABLE contact_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic TEXT,
  name TEXT,
  email TEXT,
  phone TEXT,
  company TEXT,
  subject TEXT,
  message TEXT,
  timestamp TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security aktivieren
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_designs ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own designs" ON saved_designs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own designs" ON saved_designs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Anyone can insert contact requests" ON contact_requests FOR INSERT WITH CHECK (true);
```

### D) Storage Buckets einrichten

Im Supabase Dashboard → **Storage**:
- Neuer Bucket: `designs` (public: false)
- Neuer Bucket: `uploads` (public: false)  
- Neuer Bucket: `previews` (public: true)

---

## ✨ Features im Überblick

### Konfigurator
| Feature | Status |
|---|---|
| 6 Produkttypen (Trikot, Jersey, T-Shirt, Hoodie, Shorts ×2) | ✅ |
| Vorne / Hinten / Seite Ansicht | ✅ |
| Farben pro Bereich (Körper, Kragen, Ärmel...) | ✅ |
| Echtzeit-Farbvorschau auf SVG | ✅ |
| Text hinzufügen (Drag & Drop, Resize, Rotate) | ✅ |
| 8 Schriftarten, Größe, Fett/Kursiv/Großbuchstaben | ✅ |
| Textfarbe aus Palette | ✅ |
| 15 Icons (Emojis, Sport-Symbole) | ✅ |
| Shapes (Rechteck, Kreis, Dreieck, Linie, Stern) | ✅ |
| Bild-Upload mit Qualitätsprüfung (min. 800×800px) | ✅ |
| Ebenen-Panel (Reihenfolge, Löschen, Auswählen) | ✅ |
| Undo/Redo (Ctrl+Z / Ctrl+Y) | ✅ |
| Duplizieren (Ctrl+D) | ✅ |
| Objekt-Properties-Panel (X, Y, Breite, Rotation) | ✅ |
| Zentrieren (H/V) | ✅ |
| Zoom (In/Out/Reset) | ✅ |
| Größenauswahl (XS–3XL) | ✅ |
| Mengenrabatte (5/10/20 Stück) | ✅ |
| Design speichern (lokal + Supabase) | ✅ |

### Authentifizierung
| Feature | Status |
|---|---|
| Registrierung mit Name, E-Mail, Passwort, Verein | ✅ |
| Login / Logout | ✅ |
| Passwort zurücksetzen | ✅ |
| Session-Persistierung | ✅ |
| Account-Dashboard | ✅ |

### Bestellprozess
| Feature | Status |
|---|---|
| Design-Übersicht (3 Ansichten) | ✅ |
| Produktspezifikationen-Tabelle | ✅ |
| Größentabelle für Produktion | ✅ |
| Druckanweisungen für Händler | ✅ |
| Preisberechnung inkl. MwSt. | ✅ |
| Kontaktdaten-Formular | ✅ |
| Druckbare Übersicht (window.print) | ✅ |
| Bestellbestätigung mit ID | ✅ |

---

## 🎨 Design anpassen

### Farben / Branding (in `css/main.css`):
```css
:root {
  --accent: #C8FF00;          /* Hauptfarbe — hier anpassen! */
  --bg-primary: #080808;      /* Hintergrund */
  --text-primary: #FFFFFF;    /* Textfarbe */
}
```

### Logo:
Suche in allen HTML-Dateien nach `FORM<span>PEAK</span>` und ersetze mit deinem Namen.

### Produktpreise (in `js/configurator.js`, Zeile ~480):
```javascript
const basePrices = {
  football_shirt: 24.90,
  football_shorts: 19.90,
  basketball_jersey: 22.90,
  // ...
};
```

---

## 📦 Abhängigkeiten (CDN – keine Installation nötig)

| Bibliothek | Version | Zweck |
|---|---|---|
| [Fabric.js](http://fabricjs.com/) | 5.3.1 | Canvas-Konfigurator |
| [Font Awesome](https://fontawesome.com/) | 6.5.0 | Icons |
| [Google Fonts](https://fonts.google.com/) | – | Barlow Condensed, DM Sans, Bebas Neue |
| [Supabase JS](https://supabase.com/docs/reference/javascript) | 2.x | Datenbank & Auth |

---

## 🔐 Sicherheitshinweise

- Niemals den `service_role` Key im Frontend verwenden — nur `anon` Key
- Row Level Security (RLS) auf allen Tabellen aktivieren (SQL oben)
- Supabase Auth-E-Mails anpassen: Dashboard → Authentication → Email Templates
- Für Produktion: eigene Domain + HTTPS (GitHub Pages macht das automatisch)

---

## 📞 Support

Bei Fragen zu diesem Projekt: Öffne ein Issue im GitHub-Repository.

---

*FORMPEAK — Dein Design. Unsere Qualität.* 🟢
