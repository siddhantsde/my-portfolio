# Favorites Real Images Directory

Drop your real photos/images here for the 12 favorites in **My Favorites Vault**.

### Recommended Filenames & Formats:
- `bob-odenkirk.jpg` (or `.png` / `.webp`) — Favorite Actor
- `interstellar.jpg` — Favorite Movie
- `stranger-things.jpg` — Favorite Series
- `scifi.jpg` — Favorite Genre
- `let-it-happen.jpg` — Favorite Song
- `cities-skylines.jpg` — Favorite Game
- `japan.jpg` — Favorite Country
- `new-york-city.jpg` — Favorite City
- `dosa.jpg` — Favorite Food
- `cricket.jpg` — Favorite Sport
- `rajasthan-royals.jpg` — Favorite Team
- `harry-potter.jpg` — Favorite Book Series

### How It Works in Code:
Each item in `src/sections/Favorites/FavoritesSection.tsx` has an `imageSrc` property:
```ts
{
  id: 'bob-odenkirk',
  category: 'Favorite Actor',
  name: 'Bob Odenkirk',
  tag: 'ACTOR // CINEMA',
  accentColor: '#D4AF37',
  imageSrc: '/favorites/bob-odenkirk.jpg',
}
```
If you drop an image named `bob-odenkirk.jpg` in this folder, it will automatically show up when the card is flipped!
If an image hasn't been uploaded yet, the vault automatically falls back to the custom pixel/voxel graphic illustration.
