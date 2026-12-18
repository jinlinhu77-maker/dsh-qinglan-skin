# 青岚 · Mistveil

<img src="packages/qinglan-skin/icon.svg" width="48" align="right" alt="青岚图标">
<img src="packages/christmas-snow/icon.svg" width="48" align="right" alt="圣诞帽图标">

给 DeepSeek Harness Web 客户端的两枚本地外观插件：**青岚 · Mistveil** 山水纸墨主题，以及可单独启停的季节性叠加装饰 **圣诞初雪**。

非官方社区项目，与 DeepSeek 官方无关。已在 DeepSeek Harness Desktop `0.3.0-rc.4` 实际验证，遵循 [MIT 许可证](LICENSE)。

## 包含的内容

| 插件目录 | 作用 |
| --- | --- |
| [`packages/qinglan-skin`](packages/qinglan-skin) | **青岚 · Mistveil**：松烟墨绿侧栏、宣纸米白主画布、青瓷强调色、玉色渐变用户气泡、柔光输入卡片、重配的明暗语义色与标题宋体衬线。 |
| [`packages/christmas-snow`](packages/christmas-snow) | **圣诞初雪**：给账号头像戴上正立的红白圣诞帽（侧栏 24px 头像 + 设置页 32px 头像）；在消息输入框顶部堆一层对称、柔软的积雪，上方落两层细雪。 |

两枚插件相互独立：可以只安装青岚；也可以在圣诞节前后单独停用圣诞初雪，保留日常皮肤。它们都只改外观，**不注册工具、不读写会话、不发起网络请求、不改变模型或权限行为**。

### 圣诞初雪 · 输入区实拍

![圣诞初雪：输入框顶部的积雪与飘雪，深色外观](docs/xmas-composer-dark.png)

> 仓库内的截图只保留不含个人信息的输入区细节。浅色与深色两套外观均实际运行验证过；飘雪会自动适配当前主题，系统启用「减弱动态效果」时会停下飘落动画。

## 安装

要求：DeepSeek Harness Desktop `0.3.0-rc.4`（带 Web 客户端和插件管理器）。先在终端克隆仓库：

```powershell
git clone https://github.com/jinlinhu77-maker/dsh-qinglan-skin.git
```

然后在 DSH 中打开 **插件 → 添加插件**，在输入框里粘贴**本地插件目录的绝对路径**，点安装并启用：

1. `<克隆目录>\packages\qinglan-skin` — 青岚主题（可选）
2. `<克隆目录>\packages\christmas-snow` — 圣诞初雪装饰（可选）

例如克隆到 `D:\code\dsh-qinglan-skin` 时，第一项填 `D:\code\dsh-qinglan-skin\packages\qinglan-skin`。两枚插件都没有第三方依赖，也不需要额外构建步骤；安装后在 **插件** 页可以分别启用、停用或卸载，无需重启。

更新代码时在仓库目录执行 `git pull`，然后在 DSH 插件页将对应插件关一下再开，页面会重新加载最新文件。

## 分享给朋友

- **推荐**：直接发送仓库链接 `https://github.com/jinlinhu77-maker/dsh-qinglan-skin`，朋友按上面的步骤克隆并选择对应子目录安装。
- **离线分享**：打包 `packages/qinglan-skin` 或 `packages/christmas-snow` 整个文件夹（保持 `package.json`、`client.js`、`cordis.patch.yml`、`locale` 与 `icon.svg` 在一起），对方解压后在 **添加插件** 中填写该文件夹的绝对路径。单个主题只有二十多 KB，不含截图时圣诞装饰约 12 KB。

如果对方的 DSH 不是 `0.3.0-rc.4`：主题配色通过公开的主题令牌层生效，通常仍可用；部分造型（侧栏背景、气泡、输入框积雪、头像位置等）使用了该版本的组件样式选择器，宿主升级后可能需要适配，欢迎提交 Issue / PR。

## 自定义与开发

- 青岚：颜色集中在 `packages/qinglan-skin/client.js` 顶部的 `TOKEN_PAIRS`（每项为 `[浅色, 深色]`）；纸张、侧栏、气泡与输入卡片细节在同文件的 `CSS` 字符串里。
- 圣诞初雪：圣诞帽是一段内联矢量 SVG；积雪路径由一段低矮的对称轮廓函数生成；两层飘雪为 `GRgSLq_card::after` 的两个平铺图案，修改 `background-size`、`background-position` 动画或配色变量即可调整密度与速度。
- 全部效果使用 `ctx.effect` 注册，并在插件卸载时清理注入的 `<style>` 与 body 标记；可用 `node --check packages/*/client.js` 做语法检查。

详细说明见各包内的 [青岚 README](packages/qinglan-skin/README.md) 与 [圣诞初雪 README](packages/christmas-snow/README.md)。

## English quick start

An unofficial, MIT-licensed appearance pack for DeepSeek Harness Desktop `0.3.0-rc.4`.

- **Qinglan · Mistveil** (`packages/qinglan-skin`): a pine-ink, rice-paper and celadon theme with carefully tuned light/dark semantic tokens, jade message bubbles and a softly lit composer.
- **Christmas snowfall** (`packages/christmas-snow`): an upright Santa hat on the 24px sidebar avatar and 32px Settings avatar, plus centered drifting snow and a soft snowdrift resting on the message composer.

Clone the repo, open **Plugins → Add plugin** in DSH and enter the absolute local path of `packages/qinglan-skin` and/or `packages/christmas-snow`. Enable them separately in the Plugins page. No build step or third-party dependencies are required. Both packages are visual-only: no tools are registered, nothing is uploaded, and conversations are not read or written. Later DSH builds may change component class names; only those styling hooks may need an update, while the theme-token palette remains the stable fallback.

## License

[MIT](LICENSE) © 2026 jinlinhu77-maker and contributors
