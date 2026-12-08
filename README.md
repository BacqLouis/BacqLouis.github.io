# Portfolio · Louis Bacquet

Mon portfolio, fait en **React + Vite** et publié sur **GitHub Pages**.

## Lancer en local

Dans PowerShell, utiliser `npm.cmd` (sur ce PC, `npm` tout court est bloqué par la politique d'exécution) :

```powershell
npm.cmd install
npm.cmd run dev
```

Puis ouvrir http://localhost:5173.

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Les textes des projets | `src/data/projets.js` |
| Le parcours, les compétences, les chiffres, le contact | `src/data/profil.js` |
| Une image | `src/assets/` |
| Les couleurs | `src/index.css` (les variables `--…` en haut) |
| Une section | `src/components/<Section>.jsx` et son `.css` |

## Les effets, et où ils sont codés

| Effet | Fichier | Ce qu'il utilise |
|---|---|---|
| Apparition au défilement | `components/Reveal.jsx` | `useRef`, `useEffect`, `IntersectionObserver` |
| Mots qui changent dans l'accueil | `components/MotsQuiDefilent.jsx` | `useState`, `useEffect` + `setInterval` |
| Bande qui suit le sens du défilement | `components/Bande.jsx` | `useRef`, `requestAnimationFrame` |
| Comparateur avant / après Decathlon | `components/Comparateur.jsx` | `useState`, événements pointeur |
| Frise du parcours qui se remplit | `components/Parcours.jsx` | `useState`, `useEffect`, écouteur `scroll` |
| Barre de progression et lien actif | `components/Nav.jsx` | `useState`, `useEffect`, écouteur `scroll` |

Chaque fichier est commenté en français.

## Mise en ligne

Le fichier `.github/workflows/deploy.yml` construit et publie le site à chaque `git push` sur `main`.
Dans le dépôt GitHub : **Settings → Pages → Source : GitHub Actions**.
