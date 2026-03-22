import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { NotesList } from './components/NotesList';
import { Editor } from './components/Editor';
import AIChat from '../components/AIChat';

export interface Note {
  id: string;
  title: string;
  content: string;
}

const defaultNotes: Note[] = [
  { id: '1', title: '产品设计想法', content: '探索新的用户界面设计模式，重点关注极简主义和直观的用户体验。\n\n参考案例：\n- Apple Notes 的简洁性\n- Notion 的灵活性\n- Linear 的流畅性\n\n核心设计原则：\n1. 保持界面简洁，减少视觉噪音\n2. 使用柔和的色彩和阴影\n3. 确保操作流畅且有反馈\n4. 集成智能 AI 助手功能' },
  { id: '2', title: '会议纪要', content: '与设计团队讨论了下一季度的路线图，主要关注移动端优化和性能提升。决定下周三前产出第一版移动端原型。' },
];

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const savedNotes = localStorage.getItem('my_ai_notes');
    return savedNotes ? JSON.parse(savedNotes) : defaultNotes;
  });

  const [aiAvatar, setAiAvatar] = useState(() => {
    return localStorage.getItem('my_ai_avatar') || '✨';
  });

  const [selectedFolder, setSelectedFolder] = useState('all');
  // 启动时优先选中第一篇笔记
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(notes.length > 0 ? notes[0].id : null);

  useEffect(() => {
    localStorage.setItem('my_ai_notes', JSON.stringify(notes));
    localStorage.setItem('my_ai_avatar', aiAvatar);
  }, [notes, aiAvatar]);

  // 👉 新增：创建新笔记的魔法
  const handleCreateNote = () => {
    const newNote: Note = {
      id: Date.now().toString(), // 用时间戳做唯一ID
      title: '',
      content: ''
    };
    setNotes([newNote, ...notes]); // 把新笔记加到最前面
    setSelectedNoteId(newNote.id); // 立刻选中这篇新笔记
  };

  // 👉 新增：删除笔记的魔法
  const handleDeleteNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // 阻止点击删除按钮时触发“选中笔记”的事件
    const newNotes = notes.filter(n => n.id !== id);
    setNotes(newNotes);
    
    // 如果删掉的是当前正在看的笔记，就自动选中第一篇（如果没有笔记了，就显示空白）
    if (selectedNoteId === id) {
      setSelectedNoteId(newNotes.length > 0 ? newNotes[0].id : null);
    }
  };

  const currentNote = notes.find(n => n.id === selectedNoteId);

  const handleUpdateNote = (id: string, newTitle: string, newContent: string) => {
    setNotes(notes.map(note => note.id === id ? { ...note, title: newTitle, content: newContent } : note));
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F5F7]" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "San Francisco", "Helvetica Neue", sans-serif' }}>
      {/* 注入新建指令 */}
      <Sidebar selectedFolder={selectedFolder} onSelectFolder={setSelectedFolder} onCreateNote={handleCreateNote} />
      
      {/* 注入真实数据和删除指令 */}
      <NotesList notes={notes} selectedNoteId={selectedNoteId} onSelectNote={setSelectedNoteId} onDeleteNote={handleDeleteNote} />
      
      {/* 如果没有笔记了，展示一个优雅的空白页 */}
      {currentNote ? (
        <Editor note={currentNote} onUpdateNote={handleUpdateNote} aiAvatar={aiAvatar} />
      ) : (
        <div className="flex-1 h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center text-gray-400">
          <div className="text-center transition-all">
            <div className="text-6xl mb-4">📝</div>
            <p className="text-lg">点击左侧 <span className="text-blue-500 font-medium">新建笔记</span> 开始记录</p>
          </div>
        </div>
      )}
      
      <AIChat notes={notes} aiAvatar={aiAvatar} setAiAvatar={setAiAvatar} />
    </div>
  );
}