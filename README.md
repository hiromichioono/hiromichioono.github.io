# Ohno's Link Hub

星座をテーマにした美しいアニメーション付きのリンク集ページです。

## 特徴

- 星座をテーマにした背景アニメーションと、マウスに合わせて傾くカード(OS の「視差効果を減らす」設定では停止)
- モダンでレスポンシブなデザイン
- 各星座に合わせたカラースキーム

## 技術スタック

- HTML5
- CSS3 (カスタムプロパティ、アニメーション)
- JavaScript
- 外部 CDN・Web フォントは不使用(フォントは OS 標準、アイコンはローカルの SVG)

## ローカルでの実行方法

1. リポジトリをクローン
```bash
git clone https://github.com/hiromichioono/hiromichioono.github.io.git
```

2. ローカルサーバーを起動
```bash
python3 -m http.server 8000
```

3. ブラウザで以下のURLにアクセス
```
http://localhost:8000
```

## プロジェクト構造

```
hiromichioono.github.io/
├── index.html          # メインのHTMLファイル
├── css/style.css       # スタイル
├── css/noscript.css    # JS が動かないときにローディング画面を隠す
├── js/main.js          # 星空の背景・カードの動き
├── images/
│   ├── profile.webp    # プロフィール画像
│   ├── ogp.jpg         # OGP画像(1200x630)
│   ├── favicon.svg     # ファビコン
│   └── icons/          # リンク用アイコン(SVG)
├── scripts/check-links.sh          # 外部リンクが開けるかを確認(X・Facebook は対象外)
├── .github/workflows/link-check.yml # 上のスクリプトを毎週月曜に自動実行
└── .gitignore          # Gitの除外設定ファイル
```

## 作者

大野 弘道 (Hiromichi Ohno)
