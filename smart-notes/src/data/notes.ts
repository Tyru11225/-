export type Note = {
  id: string;
  folder: "work" | "personal";
  title: string;
  excerpt: string;
  date: string;
  category: string;
  content: string;
};

export const NOTES: Note[] = [
  {
    id: "1",
    folder: "work",
    title: "产品设计想法",
    excerpt:
      "探索新的用户界面设计模式，重点关注极简主义和直观的用户体验。",
    date: "2026年3月19日",
    category: "产品",
    content: `探索新的用户界面设计模式，重点关注极简主义和直观的用户体验。

参考案例：
- Apple Notes 的简洁性与流畅的动画
- Notion 的灵活性与强大的功能
- Linear 的精致交互与极致响应

核心设计原则：
1. 保持界面简洁，减少视觉噪音
2. 使用柔和的色彩、精致的阴影和圆角
3. 确保操作流程有反馈
4. 集成智能 AI 助手功能
5. 采用 Apple 原生设计语音的美学标准

技术实现：
- 毛玻璃效果（backdrop-blur）与柔和阴影
- 按钮悬停反馈（hover）与轻量过渡（transition）`,
  },
  {
    id: "2",
    folder: "work",
    title: "会议记录",
    excerpt:
      "与设计团队讨论了下个季度的路线图，主要关注移动端体验优化和性能监控。",
    date: "2026年3月18日",
    category: "工作",
    content: `与设计和研发讨论了下个季度的路线图，重点关注移动端体验优化与性能监控方案……`,
  },
  {
    id: "3",
    folder: "personal",
    title: "学习笔记：AI 集成",
    excerpt:
      "深入研究如何将 AI 智能助手集成到现有应用中，并提升用户体验。",
    date: "2026年3月17日",
    category: "学习",
    content: `深入研究如何将 AI 智能助手集成到现有应用中，包括 Prompt 设计、上下文管理和多模态能力……`,
  },
  {
    id: "4",
    folder: "work",
    title: "灵感收集",
    excerpt:
      "收集了一些优秀的设计案例，包括苹果、Notion 等公司的产品界面设计方案和动效表现……",
    date: "2026年3月16日",
    category: "灵感",
    content: `收集了一些优秀的设计案例，包括苹果、Notion 等公司的产品界面设计方案和动效表现……`,
  },
  {
    id: "5",
    folder: "personal",
    title: "每日日记",
    excerpt: "今天完成了笔记应用的 UI 设计，感觉非常满意。整体极简风格效果很好。",
    date: "2026年3月15日",
    category: "日记",
    content: `今天完成了笔记应用的 UI 设计，感觉非常满意。整体极简风格效果很好，还计划加入更多动画细节……`,
  },
  {
    id: "6",
    folder: "work",
    title: "项目规划",
    excerpt: "整理下一步功能：搜索、高亮、编辑器、以及更丝滑的毛玻璃交互反馈。",
    date: "2026年3月14日",
    category: "规划",
    content: `整理下一步功能：搜索、高亮、编辑器，以及更丝滑的毛玻璃交互反馈。接下来会重点优化性能与动效一致性。`,
  },
];

