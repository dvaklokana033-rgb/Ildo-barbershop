# Barbershop Ildo – Dizanje na produkciju (korak po korak)

## Opcija A: Vercel (preporučeno, bez koda)

### Korak 1: GitHub (ako još nemaš repozitorij)
1. Otvori [github.com](https://github.com) i uloguj se.
2. Klikni **"+"** gore desno → **"New repository"**.
3. Ime: npr. `ildo-barbershop`, ostavi **Private** ili **Public** → **Create repository**.
4. Na svom računalu otvori Terminal i uđi u folder projekta:
   ```bash
   cd "/Users/hani-pc/Desktop/Ildo barbershop"
   ```
5. Ako još nisi koristio git u ovom folderu:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TVOJ_USERNAME/ildo-barbershop.git
   git push -u origin main
   ```
   (Zamijeni `TVOJ_USERNAME` svojim GitHub usernameom. Ako te pita za login, koristi Personal Access Token umjesto lozinke.)

### Korak 2: Vercel
1. Otvori [vercel.com](https://vercel.com) u browseru.
2. Klikni **"Sign Up"** ili **"Log In"** (možeš s **GitHub** – jedan klik).
3. Nakon prijave klikni **"Add New..."** → **"Project"**.
4. U listi repozitorija nađi **ildo-barbershop** (ili kako si nazvao) i klikni **"Import"**.
5. **Framework Preset** ostavi **Next.js** (Vercel ga prepoznaje).
6. **Root Directory** ostavi prazno (ili `.`).
7. Klikni **"Deploy"**.
8. Pričekaj 1–2 minute. Kad završi, dobit ćeš link tipa:
   ```
   https://ildo-barbershop-xxxx.vercel.app
   ```
   To je tvoj **produkcijski link**.

### Korak 3: Kasnije izmjene
- Svaki put kad uradiš `git push` na `main`, Vercel automatski ponovo deploya i link ostaje isti.

---

## Opcija B: Vercel bez Git (upload foldera)

### Korak 1: Instaliraj Vercel CLI
U Terminalu:
```bash
npm install -g vercel
```

### Korak 2: Login
```bash
vercel login
```
Upiši email; dobit ćeš link za potvrdu u inboxu – klikni ga.

### Korak 3: Deploy iz foldera projekta
```bash
cd "/Users/hani-pc/Desktop/Ildo barbershop"
vercel --prod
```
- Prvi put: **Set up and deploy?** → **Y**
- **Which scope?** → odaberi svoj account (Enter).
- **Link to existing project?** → **N**
- **Project name?** → Enter (ostavi `ildo-barbershop`) ili napiši svoje.
- **In which directory is your code?** → **./** (samo Enter).

Na kraju ispisat će:
```
Production: https://ildo-barbershop-xxxx.vercel.app
```
To je produkcijski link.

---

## Opcija C: Netlify (alternativa)

1. Otvori [app.netlify.com](https://app.netlify.com) i uloguj se.
2. **"Add new site"** → **"Import an existing project"**.
3. **"Deploy with GitHub"** → odaberi repozitorij **ildo-barbershop**.
4. Build settings (ako traži):
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Base directory:** (prazno)
5. Za Next.js na Netlify bolje je uključiti **Next.js runtime** u postavkama (Build & deploy → Environment).
6. Klikni **"Deploy site"**. Dobit ćeš link tipa `https://random-name-123.netlify.app`.

---

## Provjera prije deploya

U folderu projekta pokreni:
```bash
cd "/Users/hani-pc/Desktop/Ildo barbershop"
npm run build
```
Ako build prođe bez crvenih grešaka, projekat je spreman za produkciju.
