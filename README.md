# 🍳 Recipedia

A React Native recipe management app built with Expo — add, search, and manage recipes with OCR scanning and web import.

<div align="center">

[![Version](https://img.shields.io/github/package-json/v/AntoC-dev/Recipedia/main?label=version&color=blue)](package.json)
[![React Native](https://img.shields.io/github/package-json/dependency-version/AntoC-dev/Recipedia/react-native/main?label=React%20Native&color=blue)](https://reactnative.dev/)
[![Expo](https://img.shields.io/github/package-json/dependency-version/AntoC-dev/Recipedia/expo/main?label=Expo&color=black)](https://expo.dev/)
[![TypeScript](https://img.shields.io/github/package-json/dependency-version/AntoC-dev/Recipedia/dev/typescript/main?label=TypeScript&color=blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

</div>

## ✨ Features

- 📱 **Cross-platform**: iOS and Android, portrait mode, fully offline
- 🔍 **Smart Search**: Fuzzy search across recipes, ingredients, and tags (MiniSearch)
- 📸 **OCR Scanning**: Extract recipe text from photos using ML Kit (Android) and Apple Vision (iOS)
- 🌐 **Web Import**: Import from 400+ recipe websites via an embedded Python scraper
- 📦 **Bulk Import**: Import recipe packs from HelloFresh and Quitoque with a validation workflow
- 🌍 **Multi-language**: English and French
- 🌙 **Dark Mode**: Full dark/light theme
- 🗃️ **Local Storage**: SQLite — all data stays on device, no cloud sync
- 📅 **Weekly Menu**: Plan meals and auto-generate shopping lists
- 🛒 **Shopping Lists**: Derived from your weekly menu with quantity aggregation
- 🏷️ **Smart Filtering**: Filter by ingredients, tags, time, and seasonality
- 🌱 **Seasonal Awareness**: Track ingredient seasonality for better meal planning

## 📷 Screenshots

<div align="center">

| Home | Recipe | Search |
|:----:|:------:|:------:|
| <img src="store-listing/en/phone/ios/home_overlay.png" width="200"/> | <img src="store-listing/en/phone/ios/recipe_overlay.png" width="200"/> | <img src="store-listing/en/phone/ios/search_overlay.png" width="200"/> |

| Add Recipe | Shopping List |
|:----------:|:-------------:|
| <img src="store-listing/en/phone/ios/add_overlay.jpeg" width="200"/> | <img src="store-listing/en/phone/ios/shopping_overlay.png" width="200"/> |

</div>

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v24 or higher)
- [pnpm](https://pnpm.io/) via Corepack: `corepack enable pnpm`
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- For Android: [Android Studio](https://developer.android.com/studio) with Android SDK
- For iOS: [Xcode](https://developer.apple.com/xcode/) (macOS only)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AntoC-dev/Recipedia.git
   cd Recipedia
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm start
   ```

4. **Run on your platform**
   - **Android**: `pnpm run dev:android`
   - **iOS**: `pnpm run dev:ios`

## 🏗️ Architecture

Local-first, single-user, no backend. All data lives in a SQLite database on-device.

```
src/
├── components/          # Reusable UI components (Atomic Design)
│   ├── atomic/         # Basic components (buttons, inputs)
│   ├── molecules/      # Composite components
│   └── organisms/      # Complex components
├── screens/            # App screens
├── navigation/         # Navigation configuration
├── context/           # React Context providers
├── hooks/             # Focused data hooks (useRecipes, useShopping, …)
├── utils/             # Utility functions and database
├── styles/            # Theme and styling
├── translations/      # i18n translations
└── customTypes/       # TypeScript type definitions
```

### Key Technologies

| Layer | Library |
|-------|---------|
| Framework | React Native + Expo |
| Database | SQLite via expo-sqlite |
| Navigation | React Navigation v6 |
| State | React Context + hooks |
| UI | React Native Paper |
| Search | MiniSearch (fuzzy, offline) |
| OCR | @react-native-ml-kit/text-recognition on Android, Apple Vision (`modules/vision-text-recognition`) on iOS |
| i18n | i18next |
| Recipe scraping | [recipe-scrapers](https://github.com/hhursev/recipe-scrapers) via embedded Python (Chaquopy on Android, Pyodide in a WebView on iOS) |
| Testing | Jest + RNTL + Reassure + Maestro (E2E) |

## 📖 Documentation

- [API Documentation](https://AntoC-dev.github.io/Recipedia/) — TypeScript reference, auto-generated with TypeDoc
- [Architecture](architecture/README.md) — data flow, DB schema, key invariants
- [Contributing](CONTRIBUTING.md)
- [Installation Guide](guides/installation.md)
- [FAQ](guides/faq.md)

```bash
pnpm run docs:build    # Generate TypeDoc
pnpm run docs:clean    # Clean build
```

## 🧪 Testing

### Unit Tests

```bash
pnpm run test:unit           # Run unit tests (tests/unit/)
pnpm run test:unit:watch     # Watch mode
pnpm run test:unit:coverage  # With coverage report
```

### Integration Tests

```bash
pnpm run test:integration    # Cross-module integration tests (tests/integration/)
```

### Performance Tests

```bash
pnpm run test:perf           # Reassure render benchmarks
```

### End-to-End Tests

```bash
pnpm run workflow:build-install::android  # Build + install E2E app on Android
cd tests/e2e && maestro test . --config=smoke.yaml  # Run a Maestro suite
```

## 🔧 Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm start` | Start Expo development server |
| `pnpm run dev:android` | Run on Android device/emulator |
| `pnpm run dev:ios` | Run on iOS device/simulator |
| `pnpm run quality` | Full quality suite (lint + format + typecheck + expo:doctor) |
| `pnpm run lint:fix` | Auto-fix lint issues |
| `pnpm run format` | Run Prettier |
| `pnpm run typecheck` | TypeScript check |
| `pnpm run build:test:android` | Build Android APK for testing |
| `pnpm run build:test:ios` | Build iOS app for testing |
| `pnpm run release` | Create semantic release |

## 📱 Device Support

- **iOS**: 26.0+
- **Android**: 7.0+ (API 24+)

## 🔐 Privacy

- All data stored locally — no cloud sync, no account required
- Camera used only for OCR scanning
- No analytics, no tracking

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for full guidelines. Looking for something to work on? Browse the
[project board](https://github.com/users/AntoC-dev/projects/3) — start with its **Good first issues** view.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/123-my-feature`)
3. Make your changes and add tests
4. Run quality checks (`pnpm run quality`)
5. Commit with a conventional message (`feat(#123): add my feature`)
6. Open a Pull Request

## 🐛 Issues & Requests

Use [GitHub Issues](https://github.com/AntoC-dev/Recipedia/issues) to report bugs or request features.

## 📄 License

MIT — see [LICENSE](LICENSE).

## 🙏 Acknowledgments

- [recipe-scrapers](https://github.com/hhursev/recipe-scrapers) — the Python library powering web import, supporting 400+ sites. Huge thanks to [Hristo Harsev](https://github.com/hhursev) and all contributors.
- [Expo](https://expo.dev/), [React Native](https://reactnative.dev/), [React Native Paper](https://reactnativepaper.com/)
- [ML Kit](https://developers.google.com/ml-kit) for OCR on Android
- [Chaquopy](https://chaquo.com/chaquopy/) for Python on Android
- [Pyodide](https://pyodide.org/) for Python on iOS

---

<div align="center">

[⭐ Star this repo](https://github.com/AntoC-dev/Recipedia) • [🐛 Report bug](https://github.com/AntoC-dev/Recipedia/issues/new?template=bug_report.yml) • [✨ Request feature](https://github.com/AntoC-dev/Recipedia/issues/new?template=feature_request.yml)

</div>
