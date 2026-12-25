# 概率牌室 · Odds Table

[Hugging Face · Live practice](https://huggingface.co/spaces/shengtenghou4/odds-table)

[在线试用 / Try it](https://shengtenghou4-star.github.io/odds-table/) · [离线下载 / Download](https://github.com/shengtenghou4-star/odds-table/releases/download/v1.0.0-rc.2/odds-table.html) · [反馈 / Issues](https://github.com/shengtenghou4-star/odds-table/issues)

**连续抛硬币，全是正面的概率有多小？**

先给出概率，再跑一千次随机试验，看看实验频率和理论值差多少。

Toss a coin a thousand times in batches. Compare your estimate with the observed frequency.

![概率牌室 · Odds Table 界面](preview.png)

## 从第一步开始

第一题先算连续正面。输入分数、小数或百分数，点模拟看 1,000 次试验的样本结果。不同轮次的随机结果会变化。组合题显示抽样中出现的不同卡片对数。中文长课包括条件概率、期望和心算。

直接打开 [离线文件](https://github.com/shengtenghou4-star/odds-table/releases/download/v1.0.0-rc.2/odds-table.html)，或把这个文件单独放到静态站点。无需账号和安装，现代 Chromium 浏览器可断网使用。右上角可切换语言、管理进度、查看可选统计。浏览器限制本地存储或设备权限时，可使用下方本机服务。

快速练习每轮五题。查看答案记一次未通过，答错的题可以重试或在复习中重做。设置菜单可以备份、导入和清空快速练习记录。可选中文长课单独存档，可能保存你在课内填写的练习内容。 请只导入可信文件。共享设备使用后应清除对应的浏览器站点数据。

## Quick start

Open index.html in a recent desktop browser. No account, dependencies or remote calls are required for offline practice. The top-right language menu changes the interface and quick prompts. English practice material and technical terms keep their teaching language. Long lessons use Simplified Chinese and have their own local saves. Usage counters are off by default. The optional local server accepts counts only when a participant chooses to send them.

简体中文 · 繁體中文 · English · 日本語 · 한국어 · Español · Français · Deutsch · Português · Русский · العربية

## 本地开发

需要 Python 3.10 或更高版本，仅用标准库。直接运行第一行即可从当前目录的源码生成 index.html。第二行用于本机试用，默认监听 127.0.0.1 的 8810 端口。

```sh
python build.py
python server.py --open
```

独立入口由 app.js 和 controls.js 管理，feature.js 包含本项目的专用操作，rounds.js 生成题目，lang.js 提供语言表，state.js 管理本机进度和自愿统计。请修改源码后重新构建。构建同时更新 docs/index.html，供 GitHub Pages 使用。

[统计与隐私说明](PRIVACY.md) · [版本说明](RELEASE.md)

## License

[MIT](LICENSE) · Odds Table contributors.
