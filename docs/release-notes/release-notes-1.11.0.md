# Cream Pipe 1.11.0

发布日期：2026-12-23

## 新增：弹窗高度过渡

- 新增自适应高度弹窗的平滑过渡：内容增减导致弹窗变高或变矮时，高度在约 0.24 秒内缓动到新尺寸，不再瞬间跳变。
- 覆盖新建 App、删除 App、拖入导入、清空成就、删除登录凭证、同步 Depot、分支管理、收进游离 vdf 与新手教程等自适应高度弹窗；固定高度的生成版本上线、登录控制台与侧边抽屉不受影响。
- 仅内容变化触发的弹窗高度变化播放动画；整个窗口缩放引起的宽度变化不会触发高度动画。
- 新建 App 里展开/收起「示例规则」时，弹窗高度会平滑跟随。

## 构建输出与构建历史

- 构建输出标题栏移除行数统计和「清空」按钮，只保留「复制」及运行时的「中止」。
- 构建输出运行状态按 App 隔离：只有实际运行中的 App 显示扫描线、运行计时和「中止」；切到其他 App 只显示它自己的日志与上次退出码。
- 切回运行中的 App 时，计时从全局记录的启动时间继续，不会重新从 00:00 开始；密码与 Steam Guard 提示也只属于对应 App。
- 构建历史的日志详情文字现在可以选中、复制。

## 设置与表单体验

- Steamworks Web API 的「本地密钥 / 服务器中转」选项卡提高对比度：未选中为深底浅字，选中为蓝底白字并加描边。
- 紧挨输入框的操作按钮统一为 35px，输入框仍为 36px，并在行内垂直居中，视觉上不再高于或小于输入框。适用于设置页 SDK 路径、项目文件夹、Web API 卡片，以及 Depot 编辑的内容目录、userconfig、FileExclusion 操作按钮。
- 文件夹行内改名时新增确认按钮；Enter、Esc 和失焦保存行为保留。

## 新建 App 细节

- FileExclusion 选项文案改为「添加 FileExclusion 阻挡示例」，去掉「为新 Depot」。
- 示例规则详情默认收起，点击「示例规则」才展开查看。

## 开源协议

- `LICENSE` 的版权行精简为 `Copyright (c) 2026 YingYu`。

## 其他

- 单元测试 126 项全部通过，17 种语言词条检查全部通过。

## 下载

- Windows：`Cream-Pipe-1.11.0-setup.exe` / `Cream-Pipe-1.11.0-portable.exe`
- Linux：`Cream-Pipe-1.11.0-linux-x86_64.AppImage` / `Cream-Pipe-1.11.0-linux-amd64.deb`
- macOS：`Cream-Pipe-1.11.0-mac-x64.dmg` / `Cream-Pipe-1.11.0-mac-x64.zip` / `Cream-Pipe-1.11.0-mac-arm64.dmg` / `Cream-Pipe-1.11.0-mac-arm64.zip`
- Web API 中转服务器部署包：`Cream-Pipe-relay-1.11.0.tar.gz`（需要 Node.js 20+）

**Full Changelog**: https://github.com/yingyu4451/Cream-Pipe/compare/v1.10.0...v1.11.0
