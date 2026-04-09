# ポケモン図鑑

Reactの勉強用に作成したポケモン図鑑アプリケーションです。PokeAPIを使用してポケモンの情報を表示します。

## 機能

- 第1世代のポケモン151匹を表示
- ポケモン名またはIDで検索
- ポケモンの詳細情報（画像、タイプ、高さ、重さ）を表示
- レスポンシブデザイン対応

## セットアップ

1. 依存関係のインストール:
```bash
npm install
```

2. 開発サーバーの起動:
```bash
npm run dev
```

3. ブラウザで `http://localhost:5173` を開く

## 使用技術

- React 18
- Vite
- PokeAPI (https://pokeapi.co/)

## プロジェクト構造

```
pokemon/
├── src/
│   ├── components/
│   │   ├── PokemonCard.jsx      # ポケモンカードコンポーネント
│   │   └── PokemonCard.css
│   ├── services/
│   │   └── pokemonApi.js        # API呼び出し関数
│   ├── App.jsx                  # メインアプリケーション
│   ├── App.css
│   ├── main.jsx                 # エントリーポイント
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## 学習ポイント

このプロジェクトでは以下のReactの概念を学べます：

- 関数コンポーネント
- Hooks (useState, useEffect)
- 条件付きレンダリング
- リストレンダリング
- イベントハンドリング
- 非同期処理とAPI呼び出し
- CSSモジュールとスタイリング
