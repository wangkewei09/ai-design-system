# Material Symbols 本地图标源

当前已安装 Google Material Symbols Outlined 可变字体：

- `variablefont/MaterialSymbolsOutlined[FILL,GRAD,opsz,wght].woff2`
- `variablefont/MaterialSymbolsOutlined[FILL,GRAD,opsz,wght].codepoints`
- `LICENSE.txt`

Dashboard 只加载本地 Outlined WOFF2，不请求 Google Fonts CDN，也不会静默切换到其他图标库。Rounded 和 Sharp 文件保留为原始资产，但不在当前视觉体系中启用。

默认轴为 Weight 400、Grade 0、Optical Size 20/24、Fill 0；选中态可使用 `.b2b-icon.is-filled` 切换 Fill 1。
