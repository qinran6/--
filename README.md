# Shopify 商品展示页面

> Shopify + AI Agent 实习生前端实操测试

## 项目结构

```
├── index.html          # 页面结构
├── css/style.css       # 样式（响应式布局 + 交互动效）
├── js/main.js          # 逻辑（动态渲染、筛选、收藏、菜单）
├── data/products.json  # 商品数据
└── README.md
```

## 实现思路

1. **页面结构**：采用语义化 HTML，分为 Header、Banner、商品列表、About、Footer 五个区域。
2. **数据驱动**：通过 `fetch` 加载 `data/products.json`，使用 JS 动态生成商品卡片，无手写重复 HTML。
3. **响应式布局**：CSS Grid + Media Query 适配 Desktop（3 列）、Tablet（2 列）、Mobile（1 列）。
4. **交互功能**（实现 5 项，满足「至少 2 项」要求）：
   - 商品卡片 hover 上浮 + 图片缩放
   - 加入购物车按钮点击反馈
   - 移动端汉堡菜单展开/收起
   - 按标签（New / Hot / Sale）筛选商品
   - 收藏状态切换（心形图标）
5. **视觉风格**：Shopify 品牌绿色为主色，卡片式布局，简洁现代电商风格。

## 本地预览

由于使用了 `fetch` 加载 JSON，需通过本地服务器打开（直接双击 HTML 可能因 CORS 限制无法加载数据）：

```bash
# 方式一：Python
cd 项目目录
python -m http.server 8080

# 方式二：Node.js (npx)
npx serve .
```

浏览器访问 `http://localhost:8080` 即可。

## AI 辅助说明

本项目使用 Cursor AI 辅助完成，AI 用于：
- 解析飞书文档中的测试要求与 JSON 数据
- 生成页面结构与样式框架
- 实现 JS 动态渲染与交互逻辑

人工参与部分：确认需求覆盖、调整视觉细节与代码审查。
