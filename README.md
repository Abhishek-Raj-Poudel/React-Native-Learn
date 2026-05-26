# StickerSmash

A sticker-placement mobile app built with [Expo](https://expo.dev) SDK 54. Users can select background photos from their device gallery and place stickers on top.

> **Status:** Work in progress — navigation shell and image picker are implemented; sticker placement features are forthcoming.

---

## Tech Stack

| Category          | Technology                                                   |
| ----------------- | ------------------------------------------------------------ |
| Framework         | Expo SDK ~54.0, React Native 0.81.5, React 19.1             |
| Routing           | expo-router ~6.0 (file-based, Stack + Bottom Tabs)          |
| Language          | TypeScript ~5.9 (strict mode)                                |
| Icons             | @expo/vector-icons (Ionicons, FontAwesome)                   |
| Image Display     | expo-image ~3.0                                              |
| Image Picker      | expo-image-picker ~17.0                                      |
| Gestures          | react-native-gesture-handler ~2.28 (planned)                |
| Animations        | react-native-reanimated ~4.1 (planned)                      |
| Haptics           | expo-haptics ~15 (planned)                                   |
| Linting           | ESLint 9 with eslint-config-expo ~10.0                      |
| Package Manager   | pnpm                                                         |
| Architecture      | New Architecture enabled, React Compiler experiment enabled  |

---

## Project Structure

```
StickerSmash/
├── app/                          # File-based routes (expo-router)
│   ├── _layout.tsx               # Root layout (Stack navigator)
│   ├── +not-found.tsx            # Custom 404 screen
│   └── (tabs)/
│       ├── _layout.tsx           # Bottom tab navigator layout
│       ├── index.tsx             # Home screen (main app)
│       └── about.tsx             # About screen
├── assets/
│   └── images/                   # App icons, splash, adaptive icons
├── components/
│   ├── Button.tsx                # Reusable themed button
│   └── ImageViewer.tsx           # Image display with expo-image
├── app.json                      # Expo configuration
├── tsconfig.json                 # TypeScript config
├── eslint.config.js              # ESLint flat config
├── package.json                  # Dependencies and scripts
├── AGENTS.md                     # AI agent instructions
├── CLAUDE.md                     # Claude AI reference
└── README.md                     # This file
```

---

## Screens & Routes

| Route      | Screen    | Description                                        |
| ---------- | --------- | -------------------------------------------------- |
| `/`        | Home      | Main screen — background image area + action buttons |
| `/about`   | About     | Simple placeholder about screen                    |
| `*`        | Not Found | Custom 404 with link back to home ("Bro! Not found") |

**Navigation:** Bottom tab bar with Ionicons (filled when active, outlined when inactive). Dark theme throughout (`#25292e` background). Active tab tint: `#ffd33d` (yellow).

---

## Components

### `app/_layout.tsx`
Root layout — wraps everything in a `<Stack>` navigator with a single `(tabs)` group screen (header hidden).

### `app/(tabs)/_layout.tsx`
Bottom tab navigator with two tabs: **Home** (home icon) and **About** (information icon). Configures tab bar colors and header styles.

### `app/(tabs)/index.tsx` — Home Screen
- Displays the `ImageViewer` component with a placeholder image (`android-icon-background.png`)
- _Choose a Photo_ button (primary variant, yellow border, picture icon) opens the device image gallery via `expo-image-picker`
- Selected image URI is stored in state and passed to `ImageViewer`
- Placeholder secondary button

### `app/(tabs)/about.tsx` — About Screen
Minimal screen with centered white "About us Screen" text on dark background.

### `app/+not-found.tsx` — 404 Screen
Styled "Bro! Not found" screen with an underlined link to navigate back to `/`.

### `components/ImageViewer.tsx`
Renders an image using `expo-image` at 320×440px with `borderRadius: 18`. Accepts a placeholder source or a selected image URI.

### `components/Button.tsx`
Reusable pressable button. Two variants:
- **Primary** — White background, yellow border, FontAwesome picture icon, dark text
- **Default** — Transparent background, white text

Both are 320×68px with rounded corners.

---

## Features Implemented

- [x] File-based routing (Stack + Bottom Tabs) via expo-router
- [x] Home screen with image viewer and action buttons
- [x] Device gallery image picker (`expo-image-picker`)
- [x] Image display with `expo-image`
- [x] Custom 404 page
- [x] Dark theme throughout
- [x] Reusable themed button component
- [x] Bottom tab navigation with Ionicons
- [ ] Emoji / sticker picker
- [ ] Drag, resize, rotate stickers with gestures
- [ ] Smooth animations via Reanimated
- [ ] Haptic feedback on sticker placement
- [ ] Save & share creations

---

## Configuration

### Expo (`app.json`)
- **Orientation:** Portrait only
- **Platforms:** iOS (tablet support), Android (edge-to-edge, adaptive icon), Web (static output)
- **Splash screen:** Contain-resized icon on white background (dark mode: black background)
- **Experiments:** Typed routes, React Compiler
- **Plugins:** expo-router, expo-splash-screen

### TypeScript (`tsconfig.json`)
- Extends `expo/tsconfig.base`
- Strict mode enabled
- Path alias `@/*` → `./*`

### Scripts (`package.json`)
| Command            | Action                  |
| ------------------ | ----------------------- |
| `pnpm start`       | Start Expo dev server   |
| `pnpm android`     | Start for Android       |
| `pnpm ios`         | Start for iOS           |
| `pnpm web`         | Start for web           |
| `pnpm lint`        | Run ESLint              |

---

## Getting Started

```bash
pnpm install
npx expo start
```

Press `a` for Android, `i` for iOS, or `w` for web.

---

## Development Notes

- Always consult [Expo SDK 54 docs](https://docs.expo.dev/versions/v54.0.0/) before writing code, as Expo APIs change frequently between SDK versions.
- The project uses the **New Architecture** (`newArchEnabled: true`) and the **React Compiler** experiment — be mindful of compatibility.
