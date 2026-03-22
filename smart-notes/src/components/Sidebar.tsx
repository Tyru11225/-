import { useMemo, type ReactNode } from "react";
import {
  setSearchQuery,
  setSelectedFolder,
  useSearchQuery,
} from "../store/selectionStore";

type Props = {
  selectedFolder: string;
  onSelectFolder: (folder: string) => void;
};

function IconSearch({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.5 18C14.6421 18 18 14.6421 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M21 21L16.65 16.65"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconNotebook({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 4H19C20.1046 4 21 4.89543 21 6V20C21 20.5523 20.5523 21 20 21H7C5.89543 21 5 20.1046 5 19V6C5 4.89543 5.89543 4 7 4H6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9 8H16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 12H16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconWork({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 6V4C9 3.44772 9.44772 3 10 3H14C14.5523 3 15 3.44772 15 4V6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M4 6H20V20C20 20.5523 19.5523 21 19 21H5C4.44772 21 4 20.5523 4 20V6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M4 13H20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconUser({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 21V20C20 18.8954 19.1046 18 18 18H6C4.89543 18 4 18.8954 4 20V21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function FolderButton({
  label,
  iconNode,
  active,
  onClick,
}: {
  label: string;
  iconNode: ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex w-full items-center border-0 outline-none rounded-[14px] px-4 py-2.5 text-left transition-colors duration-200",
        active
          ? "bg-[#E6E8ED] text-slate-900"
          : "bg-[#F0F2F5] text-slate-600 hover:bg-[#EDEFF3] hover:text-slate-900",
      ].join(" ")}
    >
      <span
        className={[
          "mr-3 inline-flex h-6 w-6 items-center justify-center text-[14px]",
          active ? "text-slate-900" : "text-slate-600",
        ].join(" ")}
      >
        {iconNode}
      </span>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

export function Sidebar({ selectedFolder, onSelectFolder }: Props) {
  const search = useSearchQuery();

  const folderItems = useMemo(
    () => [
      { key: "all", label: "所有笔记", icon: "notebook" as const },
      { key: "work", label: "工作", icon: "work" as const },
      { key: "personal", label: "个人", icon: "user" as const },
    ],
    []
  );

  const renderIcon = (k: (typeof folderItems)[number]["icon"]) => {
    const common = "h-4 w-4";
    if (k === "notebook") return <IconNotebook className={common} />;
    if (k === "work") return <IconWork className={common} />;
    return <IconUser className={common} />;
  };

  return (
    <aside className="flex h-full w-full flex-col gap-4 bg-transparent px-6 py-6">
      {/* Search */}
      <div className="relative">
        <div className="flex h-[44px] items-center gap-2 rounded-full bg-[#F1F1F1] px-4">
          <span className="text-slate-500">
            <IconSearch />
          </span>
          <input
            value={search}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索笔记"
            className="w-full border-0 bg-transparent p-0 text-[14px] text-slate-800 placeholder:text-slate-400 outline-none"
          />
        </div>
      </div>

      {/* Folder list */}
      <nav className="flex flex-col gap-2">
        {folderItems.map((it) => {
          const active = selectedFolder === it.key;
          return (
            <FolderButton
              key={it.key}
              label={it.label}
              iconNode={renderIcon(it.icon)}
              active={active}
              onClick={() => {
                onSelectFolder(it.key);
                setSelectedFolder(it.key);
              }}
            />
          );
        })}
      </nav>

      {/* Spacer */}
      <div className="mt-auto" />

      <button
        type="button"
        className="mx-auto mb-1 block h-[42px] w-[calc(100%-24px)] rounded-[12px] bg-[#3B65FF] text-white shadow-[0_14px_30px_rgba(59,101,255,0.25)] transition-all duration-200 ease-out hover:bg-[#3056E6] hover:shadow-[0_18px_40px_rgba(59,101,255,0.30)] active:scale-[0.98]"
        onClick={() => {
          // 暂未实现新建逻辑：先保证 1:1 展示与交互反馈
        }}
      >
        <span className="inline-flex items-center justify-center gap-2 text-[14px] font-medium">
          <span className="text-[18px] leading-none">+</span> 新建笔记
        </span>
      </button>
    </aside>
  );
}

