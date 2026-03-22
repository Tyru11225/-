import { useMemo } from "react";
import { NOTES, type Note } from "../data/notes";
import {
  setSelectedNoteId,
  useSearchQuery,
  useSelectedFolder,
} from "../store/selectionStore";

type Props = {
  selectedNoteId: string | null;
  onSelectNote: (id: string | null) => void;
};

function matchesFolder(note: Note, folder: string) {
  if (folder === "all") return true;
  return note.folder === folder;
}

export function NotesList({ selectedNoteId, onSelectNote }: Props) {
  const selectedFolder = useSelectedFolder();
  const search = useSearchQuery();

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return NOTES.filter((n) => {
      if (!matchesFolder(n, selectedFolder)) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q)
      );
    });
  }, [search, selectedFolder]);

  const activeId = selectedNoteId ?? filteredNotes[0]?.id ?? null;

  return (
    <section className="flex h-full w-full flex-col bg-transparent backdrop-blur-[20px]">
      <header className="px-8 pt-8">
        <p className="text-[20px] font-semibold text-slate-900">笔记</p>
        <p className="mt-1 text-[12px] font-medium text-slate-400">
          {filteredNotes.length} 笔记
        </p>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto px-8 pb-6 pt-6">
        {filteredNotes.map((note) => {
          const isActive = note.id === activeId;
          return (
            <button
              key={note.id}
              type="button"
              onClick={() => {
                onSelectNote(note.id);
                setSelectedNoteId(note.id);
              }}
              className={[
                "block w-full rounded-[18px] px-5 py-5 text-left transition-all duration-200 ease-out",
                isActive
                  ? "bg-[#EAF2FF] shadow-[0_18px_45px_rgba(59,130,246,0.18)]"
                  : "bg-white/55 shadow-[0_6px_18px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[0_12px_28px_rgba(0,0,0,0.07)]",
              ].join(" ")}
            >
              <h3 className="text-[16px] font-semibold leading-snug text-slate-900">
                {note.title}
              </h3>
              <p className="mt-2 text-[12px] font-medium text-slate-400">
                {note.date}
              </p>
              <p className="mt-3 line-clamp-2 text-[13px] leading-6 text-slate-600">
                {note.excerpt}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

