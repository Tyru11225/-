import { Note } from '../App';

interface NotesListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  onDeleteNote: (id: string, e: React.MouseEvent) => void; // 接收删除指令
}

export function NotesList({ notes, selectedNoteId, onSelectNote, onDeleteNote }: NotesListProps) {
  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full z-10">
      <div className="p-6 border-b border-gray-100 flex-shrink-0">
        <h2 className="text-2xl font-bold text-gray-800">笔记</h2>
        {/* 动态显示数量 */}
        <p className="text-sm text-gray-500 mt-1">{notes.length} 篇笔记</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* 把真实的笔记数据循环渲染出来 */}
        {notes.map(note => (
          <div
            key={note.id}
            onClick={() => onSelectNote(note.id)}
            className={`group relative p-4 rounded-xl cursor-pointer transition-all duration-200 border ${
              selectedNoteId === note.id
                ? 'bg-blue-50/50 border-blue-200 shadow-sm'
                : 'bg-white border-transparent hover:border-gray-200 hover:shadow-sm'
            }`}
          >
            <h3 className={`font-medium mb-1 truncate ${selectedNoteId === note.id ? 'text-blue-700' : 'text-gray-800'}`}>
              {note.title || '无标题笔记'}
            </h3>
            <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
              {note.content || '开始记录...'}
            </p>
            
            <div className="mt-4 flex justify-between items-center h-6">
              <span className="text-xs text-gray-400">
                {new Date(parseInt(note.id) || Date.now()).toLocaleDateString()}
              </span>

              {/* 👇 悬浮时才会出现的删除按钮 */}
              <button
                onClick={(e) => onDeleteNote(note.id, e)}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all"
                title="删除笔记"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
