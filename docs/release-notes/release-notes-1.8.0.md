# Cream Pipe 1.8.0

发布日期：2026-12-16

## 新增：17 种界面语言

- 重做英文界面，并新增繁体中文、日本語、한국어、Русский、Español、Português (Brasil)、Deutsch、Français、Polski、Türkçe、Italiano、Українська、ไทย、Tiếng Việt、Bahasa Indonesia，共 17 种界面语言。
- 设置页可以选择语言或跟随系统；选择会保存，下次启动继续生效。
- 各语言使用对应的复数规则、数字格式与列表分隔符。
- 新增逐语言词条检查（键对齐、占位符、复数、混入汉字等），并补充 13 项语言相关单元测试。

## 新建 App 流程调整

- 新建 App 弹窗移除平台区域，只保留 AppID、App 名字、描述和创建按钮；不再在创建时选择平台、读取后台 Depot、填写 DepotID 或内容目录。
- 创建 App 只生成 `app_*.vdf` 和项目文件夹，不再隐式创建默认的 Windows Depot。
- 平台 Depot 统一在 App 详情页的 Depot 卡片里点「＋ 新建 Depot」创建，创建时继承项目文件夹的平台子目录作为默认内容目录。
- 新建 App 的名称、AppID 错误仍会显示在弹窗内，创建成功后自动刷新列表并选中新 App。

## 修复长语言布局

- 设置页登录凭据卡片：非中文语言的「删除登录凭证」「登录 Steam」等按钮改用短译并收紧内边距，英文现在保持在同一行，不再只剩右侧按钮掉到下一行。
- Steamworks Web API 密钥卡片：按钮收紧，输入框最小宽度减小，德语、俄语等长语言不再把按钮拆成两行。
- 设置页双栏断点调整为 1400px；较窄窗口自动改为单栏，避免每栏过窄导致按钮换行。
- SDK 检查列表、编辑抽屉的字段标签改为按最长译文自动定宽，不再把长标签折成两三行。
- 侧边栏导航改为单行截断；西班牙语「构建历史」缩短为 `Historial`，避免导航折行。
- 构建输出工具栏、构建历史工具栏、工作台动作栏的右侧按钮改为整组换行并靠右，不再出现单个按钮孤零零落在下一行左侧。
- 新手教程步骤条允许在长语言下自然换行；若干过长的俄语、法语、波兰语等按钮和标题文案同步缩短。

## 其他

- README 中英文同步：说明新建 App 不再选平台、Depot 在 App 详情里创建，并补充 17 种界面语言说明。
- 单元测试 104 项全部通过，17 种语言词条检查全部通过。

## 下载

- Windows：`Cream-Pipe-1.8.0-setup.exe` / `Cream-Pipe-1.8.0-portable.exe`
- Linux：`Cream-Pipe-1.8.0-linux-x86_64.AppImage` / `Cream-Pipe-1.8.0-linux-amd64.deb`
- macOS：`Cream-Pipe-1.8.0-mac-x64.dmg` / `Cream-Pipe-1.8.0-mac-x64.zip` / `Cream-Pipe-1.8.0-mac-arm64.dmg` / `Cream-Pipe-1.8.0-mac-arm64.zip`
- 网页部署包：`Cream-Pipe-web-1.8.0.tar.gz`（需要服务器安装 Node.js 20+）

**Full Changelog**: https://github.com/yingyu4451/Cream-Pipe/compare/v1.7.0...v1.8.0
