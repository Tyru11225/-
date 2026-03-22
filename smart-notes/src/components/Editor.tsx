import { useMemo, type ReactNode } from "react";
import { NOTES } from "../data/notes";
import { useSelectedNoteId } from "../store/selectionStore";

function renderRichText(content: string) {
  const lines = content.split("\n");
  const nodes: ReactNode[] = [];

  let paragraphParts: string[] = [];
  let firstParagraph = true;

  const flushParagraph = () => {
    if (paragraphParts.length === 0) return;
    const text = paragraphParts.join(" ").trim();
    if (!text) return;
    nodes.push(
      <p
        key={`p-${nodes.length}`}
        className={[
          firstParagraph ? "mt-0" : "mt-6",
          "text-[15px] leading-7 text-slate-700",
        ].join(" ")}
      >
        {text}
      </p>
    );
    firstParagraph = false;
    paragraphParts = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i] ?? "";
    const line = raw.trimEnd();
    const t = line.trim();

    if (!t) {
      flushParagraph();
      continue;
    }

    if (t.endsWith("：")) {
      flushParagraph();
      nodes.push(
        <p
          key={`h-${nodes.length}`}
          className="mt-6 text-[14px] font-semibold leading-7 text-slate-900"
        >
          {t}
        </p>
      );
      continue;
    }

    if (t.startsWith("- ")) {
      flushParagraph();
      nodes.push(
        <p
          key={`b-${nodes.length}`}
          className="mt-2 flex gap-2 text-[14px] leading-7 text-slate-700"
        >
          <span className="shrink-0 text-slate-400">-</span>
          <span>{t.slice(2)}</span>
        </p>
      );
      continue;
    }

    const numMatch = t.match(/^(\d+)\.\s+(.*)$/);
    if (numMatch) {
      flushParagraph();
      nodes.push(
        <p
          key={`n-${nodes.length}`}
          className="mt-2 flex gap-3 text-[14px] leading-7 text-slate-700"
        >
          <span className="w-6 text-left text-slate-500">
            {numMatch[1]}.
          </span>
          <span>{numMatch[2]}</span>
        </p>
      );
      continue;
    }

    // Normal paragraph text: group consecutive lines into one paragraph.
    paragraphParts.push(t);
  }

  flushParagraph();
  return nodes;
}

export function Editor({ noteId }: { noteId: string | null }) {
  // 优先使用 App 传入的 noteId；如果为 null 则退回到第一个笔记
  // 同时保留 store 的读取，避免你后续扩展时出现状态不同步
  const storeSelectedId = useSelectedNoteId();
  const selectedId = noteId ?? storeSelectedId;

  const activeNote = useMemo(() => {
    return NOTES.find((n) => n.id === selectedId) ?? NOTES[0];
  }, [selectedId]);

  return (
    <main className="h-full w-full overflow-y-auto bg-white px-[108px] py-[114px]">
      <div key={activeNote.id} className="fade-up w-full max-w-[620px]">
        <h1 className="text-[38px] font-semibold tracking-tight text-slate-900">
          {activeNote.title}
        </h1>

        <div className="mt-7">{renderRichText(activeNote.content)}</div>
      </div>
    </main>
  );
}

