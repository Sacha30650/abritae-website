# Abritae — site vitrine

Site public premium pour présenter Abritae comme une messagerie chiffrée privée hébergée chez le client, puis son écosystème Cloud, Vault et IA locale.

## Stack

- React + TypeScript
- Vite
- Lucide icons
- CSS sur mesure, sans UI kit
- Responsive desktop/mobile
- Aucun tracker ni script tiers applicatif

## Développement

```bash
npm install
npm run dev
```

## Production

```bash
npm ci
npm run build
```

La sortie statique se trouve dans `dist/`.

## Tests navigateur

Lancer une prévisualisation :

```bash
npm run preview -- --port 4173
```

Puis :

```bash
node tests/smoke.mjs
```

Le test contrôle les vues 1440×1000 et 390×844, les interactions principales, le débordement horizontal et les erreurs JavaScript.

## Déploiement Nginx recommandé

Le domaine `abritae.fr` sert actuellement Abritae ID/Cockpit. Ne pas remplacer sa configuration sans organiser la migration.

Option recommandée :

1. servir cette vitrine sur `www.abritae.fr` ;
2. conserver temporairement le Cockpit sur `abritae.fr` ou le déplacer vers `box.abritae.fr` ;
3. après validation, rediriger `abritae.fr` vers la vitrine et conserver le Cockpit sur `box.abritae.fr`.

Exemple de racine statique :

```text
/var/www/abritae-website
```

Le CTA utilise actuellement `bonjour@abritae.fr`. Vérifier que cette adresse existe avant la mise en production.

## Contenu commercial retenu

- Box Essentiel : 990 € TTC lancement
- Box Confort : 1 890 € TTC lancement
- Premium IA : dès 2 790 € TTC
- Suite Pro : 890 € HT de setup + 149 € HT/mois

Les options Care, backup, Software-only et achat sec sont volontairement gardées en second niveau pour préserver une page principale lisible.
