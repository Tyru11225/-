import React, { useState } from 'react';
import { chatWithAI } from '../services/deepseek';

// 接收 App.tsx 传来的真实笔记数组
export default function AIChat({ notes }: { notes: { title: string; content: string }[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: string, content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsLoading(true);

    // 👇 关键点：动态提取所有真实的笔记内容，拼成记忆库！
    const allNotesText = notes.map((n, index) => `【笔记${index + 1}】标题：${n.title}\n内容：${n.content}`).join('\n\n');

    const finalPrompt = `
你是一个专属的私人笔记AI助手。请严格根据下面【我的全部笔记库】中的信息来回答用户的问题。
如果用户的问题在笔记中可以找到答案，请精准提取并总结。
如果用户的问题与笔记无关，你可以用你的通用知识友好地回答。

====== 我的全部笔记库 ======
${allNotesText}
===========================

用户的问题是：${userMsg}
    `;

    const aiResponse = await chatWithAI(finalPrompt);

    setMessages(prev => [...prev, { role: 'ai', content: aiResponse || '无响应' }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col h-[500px] transition-all">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4 font-medium flex justify-between items-center text-lg">
            <span className="flex items-center gap-2">✨ 全局 AI 助手</span>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white text-2xl leading-none">&times;</button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto bg-gray-50/50 flex flex-col gap-4 text-sm">
            {messages.length === 0 ? (
              <p className="text-gray-400 text-center mt-10">你好！我已经读取了你的所有动态笔记，你可以向我提问啦！</p>
            ) : (
              messages.map((msg, idx) => (
                <div key={idx} className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-blue-500 text-white self-end rounded-br-sm' 
                    : 'bg-white text-gray-800 border border-gray-100 self-start shadow-sm rounded-bl-sm'
                }`}>
                  {msg.content}
                </div>
              ))
            )}
            {isLoading && <div className="text-purple-500 text-xs self-start animate-pulse bg-purple-50 px-3 py-2 rounded-lg border border-purple-100">正在翻阅你的笔记...</div>}
          </div>

          <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="问问关于你的笔记..."
              className="flex-1 border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-400 text-sm"
            />
            <button onClick={handleSend} disabled={isLoading} className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 disabled:bg-purple-300 transition-colors text-sm font-medium">发送</button>
          </div>
        </div>
      )}

      {!isOpen && (
         <button onClick={() => setIsOpen(true)} className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full shadow-xl flex items-center justify-center text-white text-2xl hover:scale-105 transition-transform absolute bottom-0 right-0">✨</button>
      )}
    </div>
  );
}