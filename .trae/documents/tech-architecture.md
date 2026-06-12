## 1. 架构设计
纯前端浏览器应用，所有图片处理通过 Canvas API 在本地完成，无需后端服务。

```mermaid
flowchart TB
    subgraph "浏览器端"
        A["用户交互层<br/>React Components"] --> B["状态管理层<br/>Zustand Store"]
        B --> C["业务逻辑层<br/>Hooks / Utils"]
        C --> D["渲染层<br/>Canvas API"]
        D --> E["导出层<br/>JSZip + Blob"]
    end
```

## 2. 技术选型
- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：TailwindCSS@3
- **状态管理**：Zustand
- **路由**：单页应用，无需 react-router
- **图标库**：lucide-react
- **ZIP打包**：jszip
- **文件下载**：file-saver

## 3. 核心数据模型

### 3.1 照片数据类型
```typescript
interface PhotoItem {
  id: string;
  name: string;
  originalFile: File;
  url: string;           // 本地预览URL
  width: number;
  height: number;
  selected: boolean;
}
```

### 3.2 水印配置类型
```typescript
type WatermarkType = 'text' | 'image';
type WatermarkPosition = 'top-left' | 'top-center' | 'top-right' 
  | 'center-left' | 'center' | 'center-right' 
  | 'bottom-left' | 'bottom-center' | 'bottom-right';

interface TextWatermark {
  content: string;
  fontFamily: string;
  fontSize: number;      // 相对基准尺寸 px
  color: string;
  bold: boolean;
  italic: boolean;
}

interface ImageWatermark {
  file: File | null;
  url: string;
  width: number;         // 相对基准宽度 px
}

interface WatermarkConfig {
  type: WatermarkType;
  text: TextWatermark;
  image: ImageWatermark;
  position: WatermarkPosition;
  opacity: number;       // 0-1
  margin: number;        // 边距 px（相对基准）
  rotation: number;      // 角度 -180 ~ 180
}
```

## 4. 核心模块划分

| 模块路径 | 职责说明 |
|----------|----------|
| `src/store/watermarkStore.ts` | Zustand全局状态：照片列表、水印配置、选中管理 |
| `src/hooks/useCanvasWatermark.ts` | Canvas水印渲染逻辑（单张应用） |
| `src/hooks/useBatchExport.ts` | 批量导出 + ZIP打包逻辑 |
| `src/components/PhotoUploader.tsx` | 拖拽/点击上传组件 |
| `src/components/PhotoList.tsx` | 缩略图网格列表 |
| `src/components/PhotoCard.tsx` | 单张照片卡片 |
| `src/components/WatermarkPanel.tsx` | 配置面板容器 + Tab切换 |
| `src/components/TextWatermarkForm.tsx` | 文字水印表单 |
| `src/components/ImageWatermarkForm.tsx` | 图片水印表单 |
| `src/components/PositionPicker.tsx` | 九宫格位置选择器 |
| `src/components/PreviewCanvas.tsx` | Canvas实时预览区 |
| `src/components/ExportToolbar.tsx` | 底部导出工具栏 |
| `src/utils/imageUtils.ts` | 图片加载、尺寸计算、坐标换算 |
