# slab-dlc

昨日の続きから、すぐ始める。

今の開発には、昔では考えられなかった速さと、昔より高い品質の両方が
求められます。slab-dlc は、タスクの本質に向き合い、速さと品質を両方届けたい
あなたのための道具です。作業の進み具合は slab-dlc が覚えています。あなたは、
必要なときにそれを受け取るだけで済みます。

slab-dlc は、AWS が開発した
[AI-DLC](https://github.com/awslabs/aidlc-workflows) をフォークして作っています。
AI-DLC がチームの開発を進める仕組みなら、slab-dlc は一人ひとりの推進力を
上げる仕組みです。

![version](https://img.shields.io/badge/version-2.12.0-blue)
![license](https://img.shields.io/badge/license-MIT--0-green)

## 今できること

- 作業の進み具合を残す: `/aidlc <やりたいこと>` で始めた作業は、今どの段階に
  いるかと、決めたことが、プロジェクトの `aidlc/` に残ります。
- 昨日の続きから始める: 次の会話で `/aidlc` と打つだけで、止まった所から
  続きを始めます。Codex CLI では `$aidlc` と打ちます。
- 日本語で読む: slab-dlc 自身が出す文は日本語で表示されます。コマンド、フラグ、
  段階の名前、答えるときの選択肢は英語のままです。

## 入れ方

macOS、Linux、WSL:

```bash
curl -fsSL https://github.com/scriptlab-inc/slab-dlc/releases/latest/download/install.sh | sh
```

Windows PowerShell:

```powershell
irm https://github.com/scriptlab-inc/slab-dlc/releases/latest/download/install.ps1 | iex
```

インストーラーは、`aidlc` コマンドと、すべてのハーネスの実行環境を入れます。
Bun や Node.js を入れる必要はありません。Windows では、普通の PowerShell の
ウィンドウから実行してください。`aidlc` が見つからないときは、ターミナルのアプリか IDE を終了して
開き直してください。開いたままのアプリで新しいタブを開いても、古い PATH のままです。

新しい版は `aidlc update` で入ります。

## プロジェクトを設定する

プロジェクトのルートで、使うハーネスを選びます。

```bash
cd /path/to/your-project
aidlc config --harness claude
aidlc doctor
```

`claude` は、`kiro`、`kiro-v2`、`codex`、`cursor`、`opencode`、`copilot`
に置き換えられます。`--harness` を付けずに `aidlc config` を実行すると、
対話式のセットアップが始まります。Kiro IDE で、まだ信頼していないフォルダを
開くと、Kiro はそのフォルダを信頼するかを聞きます。**Trust Folder & Continue**
を選ぶのは、自分のプロジェクトか、中身を確かめたものだけにしてください
（[First run](docs/guide/harnesses/kiro.md#first-run) を参照）。

英語で読みたいときは、このマシンの表示言語を1回だけ記録します。

```bash
aidlc config flags --display-language en --global --yes
```

`--display-language ja` で日本語に戻ります。

## 作業を始める

設定したプロジェクトでハーネスを開き、やりたい作業を書きます。

```text
/aidlc 在庫管理の REST API を作る
```

Codex CLI では `/aidlc` の代わりに `$aidlc` を使います。Kiro IDE では、先に
チャット欄のエージェントの選択で **aidlc** を選んでください。slab-dlc は依頼から
作業の流れを選び、決まっていないことを聞き、あなたの承認を待ってから先へ進みます。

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

モデルの提供元は、ハーネスの側で設定します。推論の強いモデルで最もよく動きます。
モデルの選び方は
[Choosing a Model and Effort](docs/guide/18-install-and-lifecycle.md#choosing-a-model-and-effort)
にあります。

> [!IMPORTANT]
> 生成 AI は間違えることがあります。生成された結果と費用は、使う前に確かめて
> ください。

## 困ったとき

まずプロジェクトのルートで `aidlc doctor` を実行します。よくある直し方:

| 症状 | 直し方 |
| --- | --- |
| `aidlc` が見つからない | ターミナルのアプリか IDE を開き直す。macOS、Linux、WSL では、インストーラーが出す PATH の指示に従う |
| Codex のフックが動かない | [Codex CLI](docs/guide/harnesses/codex-cli.md) のとおり、プロジェクトのフックを信頼する |
| プロジェクトと実行環境の版がずれている | `aidlc config` を実行する |
| 更新の後にプラグインの段階が消える | `/aidlc plugin sync` を実行する |
| 更新したスキルが効かない | ハーネスの新しいセッションを始める |

調べ方と戻し方は [Troubleshooting](docs/guide/15-troubleshooting.md) にあります。

## これから

- 複数のリポジトリの関係や、覚えきれない文脈も、slab-dlc が持つようにします。
- 文脈をメモ帳や手帳から探す時間を0にします。進み具合を聞かれても、すぐに
  答えられるようにします。

## 文書

| 手引き | 使うとき |
| --- | --- |
| [Getting Started](docs/guide/01-getting-started.md) | 入れる、設定する、最初の作業を動かす |
| [User Guide](docs/guide/00-introduction.md) | 作業の流れ、型、エージェント、知識、承認の関門を使う |
| [Harness guides](docs/guide/harnesses/README.md) | ハーネスごとの違いを扱う |
| [Install and Lifecycle](docs/guide/18-install-and-lifecycle.md) | 更新する、版を固定する、アンインストールする |

手引きは本家の AI-DLC のもので、英語です。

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
```

`core/` か `harness/<name>/` を直してください。生成された `dist*` は直しません。
main にマージすると、新しい版が自動で出ます。
