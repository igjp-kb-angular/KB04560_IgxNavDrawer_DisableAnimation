# [Ignite UI for Angular 10.2 新機能] igxNavDrawer トグルアニメーションを有効化/無効化するプロパティ(disableAnimation)

IgxNavigationDrawer の開閉アニメーションを無効にするサンプルです。

`igx-nav-drawer` の `disableAnimation` プロパティに `true` を設定すると、ドロワーを開閉するときのトグルアニメーションが無効になります。既定値は `false` です。
このサンプルでは、ナビバーのメニューボタンで `nav.toggle()` を呼び、アニメーションなしでドロワーを開閉します。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] igxNavDrawer トグルアニメーションを有効化/無効化するプロパティ(disableAnimation)](https://kb.jp.infragistics.com/?p=4560)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-nav-drawer` に `[disableAnimation]="true"` を指定し、ナビバーの `(action)` イベントでドロワーを開閉しています。
- [src/app/home/home.ts](src/app/home/home.ts): ナビゲーションドロワーとナビバーのコンポーネントを import しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
