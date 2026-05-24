# StickerSmash

A simple [Expo](https://expo.dev) (SDK 54) app using expo-router with file-based routing and a Stack navigator. Two screens — Home and About — on a dark theme.

## Stack

- **Framework**: Expo SDK ~54.0, React Native 0.81, React 19.1
- **Routing**: expo-router (file-based, Stack navigator)
- **Language**: TypeScript
- **New Architecture**: Enabled
- **Linting**: ESLint with `eslint-config-expo`
- **Web**: Static output via `expo start --web`

## Screens

| Route   | Screen |
| ------- | ------ |
| `/`     | Home (Hello World + link to About) |
| `/about` | About us Screen |

## Get started

```bash
pnpm install
npx expo start
```

Press `a` for Android, `i` for iOS, or `w` for web.
