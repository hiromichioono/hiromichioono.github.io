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
├── llms.txt            # AI 向けの案内(プロフィールと各リンクの説明)
├── robots.txt          # クローラーへの読み込み許可とサイトマップの場所
├── sitemap.xml         # 公開ページの一覧
├── scripts/check-links.sh          # 外部リンクが開けるかを確認(X・Facebook は対象外)
├── .github/workflows/link-check.yml # 上のスクリプトを毎週月曜に自動実行
└── .gitignore          # Gitの除外設定ファイル
```

## AI 対応(構造化データ・llms.txt)

ChatGPT や Google の AI モードなどが「大野弘道」を正しく理解し、各リンクを本人の情報として結び付けられるようにしています。

- **構造化データ**:`index.html` の `<head>` にある `application/ld+json` に、人物情報(名前・別表記・肩書)と、本人のリンク(`sameAs`、X と GitHub)、依頼を受けて制作したサイト(`WebSite` の `creator`)と依頼主(`knows`)を書いています。名前は「大野弘道」「Hiromichi Ohno」「Hiromichi Oono」のどれで探されても同じ人とわかるようにしています
- **llms.txt**:AI 向けの案内です。プロフィールと各リンクの説明を Markdown で書いています
- **robots.txt・sitemap.xml**:すべてのクローラーにサイト全体の読み込みを許可し、ページの一覧の場所を伝えています
- X は本人のアカウントなので、リンクに `rel="me"` を付けています。Facebook は運用を止めているので、構造化データと llms.txt には入れていません
- 構造化データは内容を表示する JS ではないため、Content-Security-Policy の対象外で、そのまま読まれます。書いたあとは [リッチリザルト テスト](https://search.google.com/test/rich-results) で URL を確かめると安心です

### リンクを追加・変更したとき

1. `index.html` のリンク
2. `index.html` の構造化データ(`sameAs`、または制作したサイトの `WebSite` と `knows`)
3. `llms.txt` の該当する行
4. `sitemap.xml` の `lastmod` を更新日にする

の4か所をそろえてください。

## 作者

大野 弘道 (Hiromichi Ohno)
