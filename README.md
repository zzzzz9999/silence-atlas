# Silence Atlas

一款移动端优先的本地聊天间隔可视化工具。粘贴聊天记录、移动“沉默阈值”，消息之间的时间空白会变成可变化的地形柱。

## 使用

直接打开 `index.html`，聊天格式为：

```text
2026-07-12 09:00:00  我: 到家了吗
2026-07-12 09:00:08  你: 刚到
```

所有分析都在浏览器完成，不上传、不保存。按 `Ctrl/Cmd + Enter` 也可重新分析。

## 验证

```bash
npm test
npm run build
```

发布后会通过 GitHub Pages 提供在线体验。

MIT License
