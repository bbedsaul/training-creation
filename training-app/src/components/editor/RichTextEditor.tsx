"use client";

import { useEditor, EditorContent, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Link from "@tiptap/extension-link";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Link as LinkIcon,
  Sparkles,
} from "lucide-react";
import { cn } from "@/utils/cn";

type RichTextEditorProps = {
  content: string;
  onChange: (content: string) => void;
  onAIClick?: () => void;
  placeholder?: string;
  className?: string;
};

type ToolbarButtonProps = {
  onClick: () => void;
  isActive?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  label: string;
};

function ToolbarButton({
  onClick,
  isActive,
  disabled,
  children,
  label,
}: ToolbarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "rounded p-1.5 transition-colors",
        isActive
          ? "bg-primary/10 text-primary"
          : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      {children}
    </button>
  );
}

function EditorToolbar({
  editor,
  onAIClick,
}: {
  editor: Editor;
  onAIClick?: () => void;
}) {
  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL", previousUrl);

    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-neutral-200 p-2">
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        isActive={editor.isActive("bold")}
        label="Bold"
      >
        <Bold className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        isActive={editor.isActive("italic")}
        label="Italic"
      >
        <Italic className="h-4 w-4" />
      </ToolbarButton>

      <div className="mx-1 h-5 w-px bg-neutral-200" />

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        isActive={editor.isActive("bulletList")}
        label="Bullet list"
      >
        <List className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        isActive={editor.isActive("orderedList")}
        label="Numbered list"
      >
        <ListOrdered className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        isActive={editor.isActive("blockquote")}
        label="Quote"
      >
        <Quote className="h-4 w-4" />
      </ToolbarButton>

      <div className="mx-1 h-5 w-px bg-neutral-200" />

      <ToolbarButton
        onClick={setLink}
        isActive={editor.isActive("link")}
        label="Add link"
      >
        <LinkIcon className="h-4 w-4" />
      </ToolbarButton>

      <div className="mx-1 h-5 w-px bg-neutral-200" />

      <ToolbarButton
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        label="Undo"
      >
        <Undo className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        label="Redo"
      >
        <Redo className="h-4 w-4" />
      </ToolbarButton>

      {onAIClick && (
        <>
          <div className="flex-1" />
          <button
            type="button"
            onClick={onAIClick}
            className="flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 text-small font-medium text-accent transition-colors hover:bg-accent/20"
          >
            <Sparkles className="h-4 w-4" />
            AI Assist
          </button>
        </>
      )}
    </div>
  );
}

export function RichTextEditor({
  content,
  onChange,
  onAIClick,
  placeholder = "Start writing...",
  className,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-primary underline",
        },
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none p-4 focus:outline-none min-h-[200px]",
      },
    },
  });

  if (!editor) {
    return (
      <div className="rounded-md border border-neutral-200 bg-white">
        <div className="flex h-10 items-center border-b border-neutral-200 bg-neutral-50 px-2">
          <div className="h-4 w-24 animate-pulse rounded bg-neutral-200" />
        </div>
        <div className="min-h-[200px] p-4">
          <div className="h-4 w-full animate-pulse rounded bg-neutral-100" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border border-neutral-200 bg-white",
        className
      )}
    >
      <EditorToolbar editor={editor} onAIClick={onAIClick} />
      <EditorContent editor={editor} />
    </div>
  );
}
