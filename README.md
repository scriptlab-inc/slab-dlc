# AI-DLC - 1つのコア、多くのハーネス

AI-DLC（AI-Driven Development Life Cycle）は、AI のコーディング支援を、
手順が決まっていて結果を確かめられるソフトウェア開発の流れに変えます。
ハーネスに依存しない1つのコアが、Claude Code、Kiro CLI、Kiro IDE、Codex CLI、
Cursor、opencode、GitHub Copilot でそのまま動きます。

![version](https://img.shields.io/badge/version-2.12.0-blue)
![license](https://img.shields.io/badge/license-MIT--0-green)

下のクイックスタートは、AI-DLC の最新の安定版を入れます。

## クイックスタート

### 1. AI-DLC を入れる

macOS、Linux、WSL:

```bash
curl -fsSL https://github.com/awslabs/aidlc-workflows/releases/latest/download/install.sh | sh
```

Windows PowerShell:

```powershell
irm https://github.com/awslabs/aidlc-workflows/releases/latest/download/install.ps1 | iex
```

インストーラーは、AI-DLC に要るものをすべて入れます。ネイティブの `aidlc`
コマンドと、すべてのハーネスの実行環境です。Bun や Node.js を入れる必要は
ありません。ネイティブのインストールでは、フックとコマンドは `aidlc` を通して
動き、`bun` は呼びません。Windows では、今のアカウントに入れ、bin のフォルダを
ユーザーの PATH に自動で登録します。普通の PowerShell のウィンドウから
実行してください。「管理者として実行」で開いたウィンドウでは、警告と確認が
出ます。管理者として入れるのは安全性が下がるためです。別のセッションで `aidlc`
が見つからないときは、新しいターミナルを開いてください。PATH を、残る設定と
今のプロセスのどちらでも変えたくないときは、
[`-NoModifyPath`](docs/guide/18-install-and-lifecycle.md#windows-powershell)
を使います。Windows のアンインストールは、インストーラーが入れたと記録した
ユーザーの PATH の項目だけを消します。macOS、Linux、WSL では、必要なら
インストーラーが出す PATH の指示に従ってください。

プロジェクトのファイルを自分で管理したいときや、ネイティブの実行ファイルを
入れられないときは、手でコピーする方法があります。Bun が要るのはこの方法だけです。
[Bun](https://bun.sh/) を入れ、
[リリース](https://github.com/awslabs/aidlc-workflows/releases/latest) から
`aidlc-copy-runtime-X.Y.Z.tar.gz` を落とし、`runtime/<harness>/` のフォルダを
まるごとプロジェクトにコピーします。Kiro では、代わりに手引きの手でコピーする手順で
入れてください。
[Kiro](docs/guide/harnesses/kiro.md#versioned-manual-copy-alternative) は
`runtime/kiro-ide/` を、
[Kiro CLI (V2)](docs/guide/harnesses/kiro.md#kiro-cli-v2-versioned-manual-copy-alternative)
は `runtime/kiro/` をコピーし、どちらもプロジェクト自身の Kiro の設定を残す方法を
書いています。この方法では、ネイティブの `aidlc` コマンドは要りません。

コピーしたプロジェクトを新しいリリースに上げるときは、プロジェクトをもう一度
コピーせず、
[Copy Channel](docs/guide/18-install-and-lifecycle.md#copy-channel) のとおり、
そのリリースのコピー用の実行環境にあるセットアップのコマンドを実行してください。
2回目のコピーは、プロジェクトが記録したセットアップの答えとプラグインの選択を
上書きしてしまいます。

### 2. プロジェクトを設定する

プロジェクトのルートで、使うハーネスを選びます。

```bash
cd /path/to/your-project
aidlc config --harness claude
aidlc doctor
```

`claude` は、`kiro`、`kiro-v2`、`codex`、`cursor`、`opencode`、`copilot`
に置き換えられます。`--harness` を付けずに `aidlc config` を実行すると、
ターミナルが使えるときは対話式のセットアップが始まります。まだ信頼していない
プロジェクトのフォルダで Kiro IDE のターミナルを使うと、Kiro は先に、そのフォルダを
信頼するかを聞きます。**Trust Folder & Continue** を選ぶのは、自分のプロジェクトか
中身を確かめたものだけにしてください。信頼すると、そのフォルダの `.kiro` の
フックがあなたのマシンでコマンドを実行できるようになるためです。それ以外では
**Cancel** を選び、先にフォルダを確かめてください
（[First run](docs/guide/harnesses/kiro.md#first-run) を参照）。

AI-DLC 自身が出す文は日本語で表示されます。`aidlc doctor`、`aidlc config`
など自分で打つコマンドの答え、`/aidlc --status`、エンジンが書いたとおりに
エージェントが伝える手順の文が対象です。コマンド、フラグ、段階の名前、答えるときの
選択肢はそのままです。英語で読みたいときは、このマシンの表示言語を1回だけ記録します。

```bash
aidlc config flags --display-language en --global --yes
```

`--display-language ja` で元に戻ります。
[Project Flags](docs/guide/18-install-and-lifecycle.md#project-flags) を参照してください。

### 3. 作業を始める

設定したプロジェクトでハーネスを開き、やりたい作業を書きます。

```text
/aidlc Build a REST API for inventory management
```

Codex CLI では `/aidlc` の代わりに `$aidlc` を使います。Kiro IDE では、先に
チャット欄のエージェントの選択で **aidlc** を選んでください。AI-DLC は依頼から
作業の流れを選び、決まっていないことを聞き、承認の関門で止まってから先へ進みます。

モデルの提供元の設定、信頼の確認、ハーネスごとの前提は、下の表の手引きを
見てください。最初から最後までの手順は
[Getting Started](docs/guide/01-getting-started.md) にあります。

## ハーネスを選ぶ

| ハーネス | 設定 | 開く | 呼び出し | 手引き |
| --- | --- | --- | --- | --- |
| Claude Code | `aidlc config --harness claude` | `claude` | `/aidlc` | [Getting Started](docs/guide/01-getting-started.md) |
| Kiro: Kiro IDE >= 1.1.70 / Kiro CLI >= 2.24.1 (v3) | `aidlc config --harness kiro` | Kiro IDE でプロジェクトを開き、チャット欄のエージェントの選択で **aidlc** を選ぶ。または `kiro-cli --v3` を実行する（Kiro がフォルダを信頼するかを聞いたら、中身が分かっていれば **Trust, continue** を選ぶ） | `/aidlc` | [Kiro](docs/guide/harnesses/kiro.md) |
| Kiro CLI (V2) >= 2.6 | `aidlc config --harness kiro-v2` | `kiro-cli --v2`（Kiro CLI 2.21.4 以降。それより古いときは [Kiro CLI (V2) prerequisites](docs/guide/harnesses/kiro.md#kiro-cli-v2-prerequisites) を参照） | `/aidlc` | [Kiro CLI (V2)](docs/guide/harnesses/kiro.md#kiro-cli-v2) |
| Codex CLI >= 0.145.0 | `aidlc config --harness codex` | `codex` | `$aidlc` | [Codex CLI](docs/guide/harnesses/codex-cli.md) |
| Cursor | `aidlc config --harness cursor` | Cursor を開くか `agent` を実行する | `/aidlc` | [Cursor](docs/guide/harnesses/cursor.md) |
| opencode >= 1.18.29 / OpenCode 2 | `aidlc config --harness opencode` | `opencode` | `/aidlc` | [opencode](docs/guide/harnesses/opencode.md) |
| GitHub Copilot CLI >= 1.0.74 / VS Code >= 1.130 | `aidlc config --harness copilot` | Copilot CLI か VS Code | `/aidlc` | [GitHub Copilot](docs/guide/harnesses/copilot.md) |

AI-DLC 2.11.3 以前と、2026-11-04・2026-11-05 の 2.11.4 のプレビューは、2つの Kiro の名前を逆に読みます。Kiro は `--harness kiro-ide`、Kiro CLI (V2) は `--harness kiro` で、`kiro-v2` は知りません。`--harness kiro-ide` は、それらのリリースでもこのリリースでも Kiro を指します。

モデルの提供元の設定は、ハーネスの側で行います。配布するプロジェクトの設定は、
ユーザーがすでに選んだ提供元とモデルをそのまま残します。`aidlc config
providers` は、対応するプロジェクトでは Amazon Bedrock の設定を入れ、ほかの
ハーネスでは手で設定したことを記録します。Kiro CLI と Kiro IDE は、モデルの利用が
Kiro に含まれているため、提供元を答える必要はありません。Kiro CLI 2.24.1 以降で
Kiro の v3 エンジンを使うときは、`kiro` を選び、`kiro-cli --v3` を起動します
（フォルダを信頼するかを聞かれたら、中身が分かっていれば **Trust, continue** を
選びます）。`kiro-v2` は Kiro CLI (V2) です（今の Kiro CLI (V2) のプロジェクトの
切り替え方は [Kiro CLI (V2)](docs/guide/harnesses/kiro.md#kiro-cli-v2) にあります）。
方法論そのものは、提供元に依存しません。

## 推奨のモデル

AI-DLC は、推論の強いモデルで最もよく動きます。今の推奨のモデルは
Claude Opus 5.5 です。Opus が使えないときや、ハーネスのどこでモデルと推論の
強さを設定するか分からないときは、
[Choosing a Model and Effort](docs/guide/18-install-and-lifecycle.md#choosing-a-model-and-effort)
を参照してください。

## AI-DLC を使う理由

場当たりの AI コーディングは、プロジェクトが大きくなるほど前後の文脈を失います。
AI-DLC は、要件、決定、実装、テスト、運用の作業を、記録の残る1つの流れで
つなげておきます。

- 初期化から運用まで、5つのフェーズと33の段階
- 14のエージェント: 分野の専門家11、レビュー役2、流れを組み立てる役1
- 11の作業の型: 機能、不具合の修正、インフラ、セキュリティ、試作、
  大規模な開発など、よくある作業向け
- 人による承認の関門と、元の資料にひもづいたレビューの根拠
- 145種類の監査の記録、続く状態、チームの知識、学んだルール
- 対応するすべてのハーネスで、同じ決定的なエンジン

まず [Workflow Profiles](docs/guide/workflow-profiles.md) で、Classic、Express、
目的を絞った流れを比べてください。作りと方法論は
[AI-DLC Workflows 2.0 Specification](assets/AI-DLC-Workflows-2.0-Specification.pdf)
にあります。

> [!IMPORTANT]
> 生成 AI は間違えることがあります。生成された結果と費用は、使う前に確かめて
> ください。[AWS Responsible AI Policy](https://aws.amazon.com/ai/responsible-ai/policy/) を参照してください。

## 文書

| 手引き | 使うとき |
| --- | --- |
| [Getting Started](docs/guide/01-getting-started.md) | 入れる、設定する、最初の作業を動かす |
| [User Guide](docs/guide/00-introduction.md) | 作業の流れ、型、エージェント、知識、承認の関門を使う |
| [Harness guides](docs/guide/harnesses/README.md) | 提供元、信頼、実行環境のハーネスごとの違いを扱う |
| [Install and Lifecycle](docs/guide/18-install-and-lifecycle.md) | 更新する、版を固定する、オフラインで入れる、ミラーを使う、アンインストールする、プロジェクトから AI-DLC を外す |
| [Harness Engineer Guide](docs/harness-engineering/00-overview.md) | 段階、エージェント、ルール、センサー、知識を作り変える |
| [Development and Releases](DEVELOPERS.md) | PR を AI のレビュー、プレビューの試験、安定版の公開まで進める |
| [Developer Reference](docs/reference/00-overview.md) | エンジン、フック、パッケージ、テストを変える |

## リポジトリの構成

- `core/` - 手で書く、ハーネスに依存しない方法論とエンジン
- `core/tools/` - aidlc-*.ts のエンジンと作成用の道具
- `harness/<name>/` - ハーネスごとの薄いマニフェストと連携
- `plugins/<name>/` - 任意の AIDLC プラグイン
- `scripts/` - パッケージ、実行ファイル、インストーラー、リリースの道具
- `tests/` - smoke、unit、integration、end-to-end のテスト
- `docs/` - 利用者、ハーネスの作り変え、開発者向けの文書
- `dist/` と `dist-release/` - 生成される、git が無視する手元の出力

`core/` か `harness/<name>/` を直してください。生成された `dist*` は直しません。

## 開発

依存を入れ、すべてのハーネスを生成します。

```bash
bun install --frozen-lockfile
bun scripts/package.ts
```

よく使うコマンド:

```bash
bun scripts/package.ts <name>     # 1つのハーネスを生成する
bun scripts/package.ts --check    # 生成結果が毎回同じかを確かめる
bun tests/run-tests.ts --ci       # smoke、unit、integration
bun tests/run-tests.ts --release  # リリースの受け入れ試験のすべて
```

開発の流れの全体は [Contributing Guide](docs/reference/11-contributing.md) に、
別の実行環境を足す方法は
[Porting to a New Harness](docs/harness-engineering/09-porting-to-a-new-harness.md)
にあります。

## 困ったとき

まずプロジェクトのルートで `aidlc doctor` を実行します。よくある直し方:

| 症状 | 直し方 |
| --- | --- |
| `aidlc` が見つからない | Windows では、ターミナルのアプリか IDE を終了して開き直します（インストール中に開いていたものの中の新しいタブは、古い PATH のままです）。または [`-NoModifyPath`](docs/guide/18-install-and-lifecycle.md#windows-powershell) で表示された直接のコマンドを使います。Unix では、インストーラーの PATH の指示に従います。 |
| プロジェクトと実行環境の版がずれている | `aidlc config` を実行する |
| Codex のフックが動かない | [Codex guide](docs/guide/harnesses/codex-cli.md) のとおり、プロジェクトのフックを信頼する |
| Bedrock に接続できない | 設定したモデルを有効にし、AWS の認証情報とリージョンを確かめる |
| 更新の後にプラグインの段階が消える | `/aidlc plugin sync` を実行する |
| 更新したスキルが効かない | ハーネスの新しいセッションを始める |

調べ方と戻し方は [Troubleshooting](docs/guide/15-troubleshooting.md) にあります。

## 参考

- [AWS AI-DLC blog post](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/)
- [AI-DLC Method Definition Paper](https://prod.d13rzhkk8cj2z0.amplifyapp.com/)
- [Roadmap](https://awslabs.github.io/aidlc-workflows/roadmap.html)
- [License](LICENSE)
