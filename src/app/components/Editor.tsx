import { useState, useRef } from 'react';
import { chatWithAI } from '../../services/deepseek';
// 👇 引入我们刚刚安装的 Markdown 魔法工具
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface EditorProps {
  note: { id: string; title: string; content: string };
  onUpdateNote: (id: string, title: string, content: string) => void;
  aiAvatar: string;
}

export function Editor({ note, onUpdateNote, aiAvatar }: EditorProps) {
  const [selectedText, setSelectedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGeneratingTitle, setIsGeneratingTitle] = useState(false);
  
  // 👇 新增：控制当前是“编辑模式”还是“预览模式”
  const [isPreview, setIsPreview] = useState(false); 
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSelection = () => {
    // 只有在编辑模式下才允许划词（预览模式下没有 textarea）
    if (!isPreview && textareaRef.current) {
      const start = textareaRef.current.selectionStart;
      const end = textareaRef.current.selectionEnd;
      if (start !== end) {
        setSelectedText(note.content.substring(start, end));
      } else {
        setSelectedText('');
      }
    }
  };

  const handleAIAction = async (actionType: 'polish' | 'summarize' | 'translate') => {
    if (!selectedText || !textareaRef.current) return;
    setIsProcessing(true);

    let prompt = '';
    switch (actionType) {
      case 'polish': prompt = `请帮我润色以下这段文字，使其语气更专业、表达更流畅。请直接输出润色后的文本，不要包含任何解释或多余的废话：\n\n"${selectedText}"`; break;
      case 'summarize': prompt = `请用极其精简的语言，总结以下这段文字的核心要点。直接输出总结内容，不要解释：\n\n"${selectedText}"`; break;
      case 'translate': prompt = `请将以下文字翻译成地道、专业的英文。直接输出英文结果：\n\n"${selectedText}"`; break;
    }

    const aiResponse = await chatWithAI(prompt);

    if (aiResponse) {
      const start = textareaRef.current.selectionStart;
      const end = textareaRef.current.selectionEnd;
      const newContent = note.content.substring(0, start) + aiResponse + note.content.substring(end);
      onUpdateNote(note.id, note.title, newContent);
      setSelectedText(''); 
    }
    setIsProcessing(false);
  };

  const handleGenerateTitle = async () => {
    if (!note.content.trim()) return; 
    setIsGeneratingTitle(true);
    const prompt = `请根据以下笔记正文，总结一个极其简短、精准的标题。要求：只输出标题文本，不要超过15个字，不要包含任何标点符号、引号或多余的解释说明。\n\n正文内容：\n"${note.content}"`;
    const aiResponse = await chatWithAI(prompt);
    if (aiResponse) {
      const cleanTitle = aiResponse.replace(/["'”‘\n]/g, '').trim();
      onUpdateNote(note.id, cleanTitle, note.content);
    }
    setIsGeneratingTitle(false);
  };

  return (
    <div className="flex-1 h-screen bg-gradient-to-br from-gray-50 to-white flex flex-col relative overflow-hidden">
      <div className="flex-1 overflow-y-auto px-24 py-12">
        <div className="max-w-3xl mx-auto">
          
          {/* 标题和操作按钮区域 */}
          <div className="flex items-center justify-between group mb-6 relative">
            <input
              type="text"
              value={note.title}
              onChange={(e) => onUpdateNote(note.id, e.target.value, note.content)}
              className="flex-1 text-4xl font-bold text-gray-900 bg-transparent border-none outline-none placeholder-gray-300 mr-4"
              placeholder="无标题笔记"
            />
            
            {/* 👇 我们把功能按钮整合到了一个区域，悬浮时显示 */}
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {/* 预览/编辑 切换按钮 */}
              <button
                onClick={() => setIsPreview(!isPreview)}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-sm font-medium transition-all ${
                  isPreview ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {isPreview ? '👁️ 预览' : '✏️ 编辑'}
              </button>

              <button
                onClick={handleGenerateTitle}
                disabled={isGeneratingTitle || !note.content.trim()}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-sm font-medium transition-all ${
                  isGeneratingTitle 
                    ? 'bg-purple-100 text-purple-600 animate-pulse' 
                    : 'bg-purple-50 text-purple-600 hover:bg-purple-100 disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                {isGeneratingTitle ? '✨ 构思中...' : '✨ AI 标题'}
              </button>
            </div>
          </div>

          {/* 👇 核心魔法：根据状态决定显示输入框，还是渲染好的 Markdown */}
          {isPreview ? (
            <div className="w-full min-h-[500px] text-base leading-relaxed pb-32">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                // 这里我们给不同的 Markdown 元素穿上漂亮的 Tailwind 衣服
                components={{
                  h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-8 mb-4 text-gray-900" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-800 border-b pb-2" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-xl font-bold mt-5 mb-2 text-gray-800" {...props} />,
                  p: ({node, ...props}) => <p className="mb-4 text-gray-700 leading-relaxed" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-4 space-y-1 text-gray-700" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-4 space-y-1 text-gray-700" {...props} />,
                  li: ({node, ...props}) => <li className="pl-1" {...props} />,
                  blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-purple-400 bg-purple-50 pl-4 py-2 italic text-gray-700 my-4 rounded-r-lg" {...props} />,
                  code: ({node, inline, className, children, ...props}: any) => {
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline ? (
                      <div className="relative my-6 rounded-xl overflow-hidden bg-gray-900">
                        <div className="flex items-center px-4 py-2 bg-gray-800 text-gray-400 text-xs font-mono border-b border-gray-700">
                          {match ? match[1] : 'code'}
                        </div>
                        <pre className="p-4 overflow-x-auto text-sm text-gray-100 font-mono">
                          <code className={className} {...props}>{children}</code>
                        </pre>
                      </div>
                    ) : (
                      <code className="bg-gray-100 text-pink-500 px-1.5 py-0.5 rounded text-sm font-mono mx-1" {...props}>{children}</code>
                    )
                  }
                }}
              >
                {note.content || '*暂无内容...*'}
              </ReactMarkdown>
            </div>
          ) : (
            <textarea
              ref={textareaRef}
              value={note.content}
              onChange={(e) => onUpdateNote(note.id, note.title, e.target.value)}
              onMouseUp={handleSelection} 
              onKeyUp={handleSelection}   
              className="w-full min-h-[500px] text-base text-gray-700 bg-transparent border-none outline-none resize-none leading-relaxed placeholder-gray-300 font-mono"
              placeholder="支持 Markdown 语法，开始书写..."
            />
          )}
        </div>
      </div>

      {!isPreview && selectedText && (
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-md px-5 py-3 rounded-full shadow-2xl border border-gray-200 flex items-center gap-3 transition-all z-40 whitespace-nowrap">
          <span className="text-sm font-medium bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mr-2 flex items-center gap-1">{aiAvatar} AI 副驾</span>
          <button onClick={() => handleAIAction('polish')} disabled={isProcessing} className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50">润色</button>
          <div className="w-px h-4 bg-gray-300"></div>
          <button onClick={() => handleAIAction('summarize')} disabled={isProcessing} className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50">总结</button>
          <div className="w-px h-4 bg-gray-300"></div>
          <button onClick={() => handleAIAction('translate')} disabled={isProcessing} className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50">翻译</button>
          <button onClick={() => setSelectedText('')} disabled={isProcessing} className="ml-2 text-gray-400 hover:text-gray-600 text-lg leading-none">&times;</button>
          {isProcessing && <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs text-purple-500 bg-purple-50 px-3 py-1 rounded-full animate-pulse border border-purple-100">DeepSeek 正在施展魔法...</div>}
        </div>
      )}
    </div>
  );
}
