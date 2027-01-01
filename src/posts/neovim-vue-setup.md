---
title: 在 Neovim 里配好 Vue 开发环境
date: 2027-01-01
tags: [Vue, Neovim]
summary: vue_ls + ts_ls 联动、mason 回退、servers 文件夹拆分，一次配好不再折腾。
---

正文写在这里，现在是 Markdown 了。

## 为什么用 vue_ls + ts_ls

稳定版路线：vue_ls 管模板和样式，ts_ls 通过 `@vue/typescript-plugin` 管 `.vue` 里的 TypeScript 语义。

```lua
-- servers/ts_ls.lua
return {
  filetypes = { "typescript", "javascript", "vue" },
}
```
