# 山西师范大学校园三维场景

基于 Cesium + Vue 3 的校园建筑三维可视化 Demo，用 OSM 建筑轮廓数据拉伸成三维体块，支持底图切换、点击查询、高亮标注。

## 功能

- **三种底图切换**：天地图影像 / 矢量 / 地形晕染
- **建筑三维拉伸**：解析 GeoJSON 的 `height` 字段，拉伸为体块
- **点击查询**：拾取建筑，弹出 HTML 标签跟随建筑移动，显示建筑名称
- **高亮标注**：选中建筑高亮，支持标注 / 擦除两种模式
- **相机飞行**：起飞到指定机位并朝向校园

## 技术栈

- Vue 3 + TypeScript + Vite
- Cesium 1.146
- Tailwind CSS 4

## 快速开始

### 1. 安装依赖
npm install

### 2. 配置天地图 token（必需）
    (1) 到 https://console.tianditu.gov.cn/ 免费申请一个「浏览器端」key
    (2) 复制 .env.example 为 .env.local
    (3) 把 key 填进去：VITE_TDT_TOKEN=你的key

### 3. 启动
npm run dev

