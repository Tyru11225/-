import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { NotesList } from "./components/NotesList";
import { Editor } from "./components/Editor";

export default function App() {
  const [selectedFolder, setSelectedFolder] = useState("All Notes");
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  return (
    <div
      className="flex h-screen w-full overflow-hidden bg-[#F5F5F7] p-4 text-gray-800 font-sans antialiased"
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Inter, sans-serif',
      }}
    >
      {/* 主容器：16px圆角 + 超轻微扩散阴影 */}
      <div className="flex h-full w-full overflow-hidden rounded-[16px] bg-white/40 shadow-[0_18px_70px_rgba(0,0,0,0.06)] backdrop-blur-[20px]">
        {/* 左侧边栏 */}
        <div className="w-[240px] flex-shrink-0 bg-[#f2f2f7]/80 backdrop-blur-[20px]">
          <Sidebar
            selectedFolder={selectedFolder}
            onSelectFolder={setSelectedFolder}
          />
        </div>

        {/* 中间笔记列表 */}
        <div className="w-[320px] flex-shrink-0 bg-[#f2f2f7]/70 backdrop-blur-[20px] shadow-[8px_0_24px_rgba(0,0,0,0.02)]">
          <NotesList
            selectedNoteId={selectedNoteId}
            onSelectNote={setSelectedNoteId}
          />
        </div>

        {/* 右侧编辑器：纯白 */}
        <div className="flex-1 min-w-0 bg-white">
          <Editor noteId={selectedNoteId} />
        </div>
      </div>
    </div>
  );
}
