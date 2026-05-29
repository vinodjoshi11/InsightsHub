'use client'

import React from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import { Table } from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import CharacterCount from '@tiptap/extension-character-count'
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  Heading1, Heading2, Heading3,
  List, ListOrdered, ListTodo,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Quote, Code, Minus, Undo, Redo,
  Link as LinkIcon, Image as ImageIcon,
  Table as TableIcon, Highlighter,
  Subscript as SubscriptIcon, Superscript as SuperscriptIcon,
  RemoveFormatting, ChevronDown,
} from 'lucide-react'

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  maxLength?: number
}

// ─── Toolbar button ───────────────────────────────────────────────────────────

function ToolBtn({
  onClick, active, title, disabled, children
}: {
  onClick: (e: React.MouseEvent) => void
  active?: boolean
  title: string
  disabled?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => { e.preventDefault(); onClick(e) }}
      disabled={disabled}
      title={title}
      className={`p-1.5 rounded transition-colors disabled:opacity-40 disabled:cursor-not-allowed
        ${active ? 'bg-max-teal text-white' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
    >
      {children}
    </button>
  )
}

function Divider() {
  return <div className="w-px h-5 bg-border self-center mx-0.5" />
}

// ─── Color picker ─────────────────────────────────────────────────────────────

const TEXT_COLORS = ['#13352c', '#005151', '#087c79', '#dc2626', '#b45309', '#7c3aed', '#0369a1', '#000000', '#6b7280']
const HIGHLIGHT_COLORS = ['#fef08a', '#bbf7d0', '#bfdbfe', '#fecaca', '#e9d5ff', '#fed7aa', '#ffffff']

function ColorPicker({ editor }: { editor: any }) {
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); setOpen(o => !o) }}
        title="Text color"
        className="p-1.5 rounded text-muted-foreground hover:bg-muted hover:text-foreground transition-colors flex items-center gap-0.5"
      >
        <span className="text-xs font-bold" style={{ color: editor.getAttributes('textStyle').color || 'currentColor' }}>A</span>
        <ChevronDown className="w-2.5 h-2.5" />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-card border border-border rounded-lg p-2 shadow-lg min-w-[160px]">
          <p className="text-xs text-muted-foreground mb-1.5 font-medium">Text color</p>
          <div className="flex flex-wrap gap-1 mb-2">
            {TEXT_COLORS.map(c => (
              <button
                key={c}
                type="button"
                onMouseDown={(e) => { e.preventDefault(); editor.chain().focus().setColor(c).run(); setOpen(false) }}
                className="w-5 h-5 rounded border border-border hover:scale-110 transition-transform"
                style={{ background: c }}
                title={c}
              />
            ))}
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); editor.chain().focus().unsetColor().run(); setOpen(false) }}
              className="w-5 h-5 rounded border border-border text-xs text-muted-foreground hover:bg-muted"
              title="Remove color"
            >✕</button>
          </div>
          <p className="text-xs text-muted-foreground mb-1.5 font-medium">Highlight</p>
          <div className="flex flex-wrap gap-1">
            {HIGHLIGHT_COLORS.map(c => (
              <button
                key={c}
                type="button"
                onMouseDown={(e) => { e.preventDefault(); editor.chain().focus().toggleHighlight({ color: c }).run(); setOpen(false) }}
                className="w-5 h-5 rounded border border-border hover:scale-110 transition-transform"
                style={{ background: c }}
                title={c}
              />
            ))}
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); editor.chain().focus().unsetHighlight().run(); setOpen(false) }}
              className="w-5 h-5 rounded border border-border text-xs text-muted-foreground hover:bg-muted"
              title="Remove highlight"
            >✕</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Link dialog ──────────────────────────────────────────────────────────────

function LinkButton({ editor }: { editor: any }) {
  const [open, setOpen] = React.useState(false)
  const [url, setUrl] = React.useState('')
  const ref = React.useRef<HTMLDivElement>(null)

  const apply = (e: React.FormEvent) => {
    e.preventDefault()
    if (url) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: url, target: '_blank' }).run()
    } else {
      editor.chain().focus().unsetLink().run()
    }
    setOpen(false)
    setUrl('')
  }

  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <ToolBtn
        onClick={() => { setUrl(editor.getAttributes('link').href || ''); setOpen(o => !o) }}
        active={editor.isActive('link')}
        title="Insert link"
      >
        <LinkIcon className="w-4 h-4" />
      </ToolBtn>
      {open && (
        <form
          onSubmit={apply}
          className="absolute top-full left-0 mt-1 z-50 bg-card border border-border rounded-lg p-3 shadow-lg flex gap-2 min-w-[260px]"
        >
          <input
            autoFocus
            type="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="flex-1 text-sm border border-border rounded px-2 py-1 bg-background outline-none focus:ring-1 focus:ring-max-teal"
          />
          <button type="submit" className="text-xs bg-max-teal text-white px-2 py-1 rounded hover:bg-max-teal-light">Apply</button>
          {editor.isActive('link') && (
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); editor.chain().focus().unsetLink().run(); setOpen(false) }}
              className="text-xs text-destructive px-2 py-1 rounded hover:bg-muted"
            >Remove</button>
          )}
        </form>
      )}
    </div>
  )
}

// ─── Image button ─────────────────────────────────────────────────────────────

function ImageButton({ editor }: { editor: any }) {
  const [open, setOpen] = React.useState(false)
  const [url, setUrl] = React.useState('')
  const [alt, setAlt] = React.useState('')
  const ref = React.useRef<HTMLDivElement>(null)

  const apply = (e: React.FormEvent) => {
    e.preventDefault()
    if (url) editor.chain().focus().setImage({ src: url, alt }).run()
    setOpen(false); setUrl(''); setAlt('')
  }

  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <ToolBtn onClick={() => setOpen(o => !o)} title="Insert image">
        <ImageIcon className="w-4 h-4" />
      </ToolBtn>
      {open && (
        <form
          onSubmit={apply}
          className="absolute top-full left-0 mt-1 z-50 bg-card border border-border rounded-lg p-3 shadow-lg flex flex-col gap-2 min-w-[260px]"
        >
          <input
            autoFocus
            type="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="Image URL"
            className="text-sm border border-border rounded px-2 py-1 bg-background outline-none focus:ring-1 focus:ring-max-teal"
          />
          <input
            type="text"
            value={alt}
            onChange={e => setAlt(e.target.value)}
            placeholder="Alt text (optional)"
            className="text-sm border border-border rounded px-2 py-1 bg-background outline-none focus:ring-1 focus:ring-max-teal"
          />
          <button type="submit" className="text-xs bg-max-teal text-white px-2 py-1 rounded hover:bg-max-teal-light self-end">Insert</button>
        </form>
      )}
    </div>
  )
}

// ─── Table button ─────────────────────────────────────────────────────────────

function TableButton({ editor }: { editor: any }) {
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const cmd = (fn: () => void) => { fn(); setOpen(false) }

  return (
    <div ref={ref} className="relative">
      <ToolBtn onClick={() => setOpen(o => !o)} active={editor.isActive('table')} title="Table">
        <TableIcon className="w-4 h-4" />
      </ToolBtn>
      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-card border border-border rounded-lg p-2 shadow-lg min-w-[180px] flex flex-col gap-0.5">
          {[
            ['Insert table', () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()],
            ['Add row after', () => editor.chain().focus().addRowAfter().run()],
            ['Add row before', () => editor.chain().focus().addRowBefore().run()],
            ['Delete row', () => editor.chain().focus().deleteRow().run()],
            ['Add col after', () => editor.chain().focus().addColumnAfter().run()],
            ['Add col before', () => editor.chain().focus().addColumnBefore().run()],
            ['Delete col', () => editor.chain().focus().deleteColumn().run()],
            ['Delete table', () => editor.chain().focus().deleteTable().run()],
          ].map(([label, fn]) => (
            <button
              key={label as string}
              type="button"
              onMouseDown={(e) => { e.preventDefault(); cmd(fn as () => void) }}
              className="text-left text-sm px-2 py-1.5 rounded hover:bg-muted text-foreground"
            >{label as string}</button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── MenuBar ──────────────────────────────────────────────────────────────────

function MenuBar({ editor }: { editor: any }) {
  if (!editor) return null

  return (
    <div className="border-b border-border p-1.5 flex flex-wrap items-center gap-0.5 bg-muted/40 rounded-t-lg">
      {/* History */}
      <ToolBtn onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Undo">
        <Undo className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Redo">
        <Redo className="w-4 h-4" />
      </ToolBtn>

      <Divider />

      {/* Headings */}
      <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} active={editor.isActive('heading', { level: 1 })} title="Heading 1">
        <Heading1 className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive('heading', { level: 2 })} title="Heading 2">
        <Heading2 className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive('heading', { level: 3 })} title="Heading 3">
        <Heading3 className="w-4 h-4" />
      </ToolBtn>

      <Divider />

      {/* Inline formatting */}
      <ToolBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} title="Bold">
        <Bold className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} title="Italic">
        <Italic className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive('underline')} title="Underline">
        <UnderlineIcon className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')} title="Strikethrough">
        <Strikethrough className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleSubscript().run()} active={editor.isActive('subscript')} title="Subscript">
        <SubscriptIcon className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleSuperscript().run()} active={editor.isActive('superscript')} title="Superscript">
        <SuperscriptIcon className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive('code')} title="Inline code">
        <Code className="w-4 h-4" />
      </ToolBtn>

      <Divider />

      {/* Color & highlight */}
      <ColorPicker editor={editor} />
      <ToolBtn onClick={() => editor.chain().focus().toggleHighlight().run()} active={editor.isActive('highlight')} title="Highlight">
        <Highlighter className="w-4 h-4" />
      </ToolBtn>

      <Divider />

      {/* Alignment */}
      <ToolBtn onClick={() => editor.chain().focus().setTextAlign('left').run()} active={editor.isActive({ textAlign: 'left' })} title="Align left">
        <AlignLeft className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().setTextAlign('center').run()} active={editor.isActive({ textAlign: 'center' })} title="Align center">
        <AlignCenter className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().setTextAlign('right').run()} active={editor.isActive({ textAlign: 'right' })} title="Align right">
        <AlignRight className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().setTextAlign('justify').run()} active={editor.isActive({ textAlign: 'justify' })} title="Justify">
        <AlignJustify className="w-4 h-4" />
      </ToolBtn>

      <Divider />

      {/* Lists */}
      <ToolBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} title="Bullet list">
        <List className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} title="Ordered list">
        <ListOrdered className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleTaskList().run()} active={editor.isActive('taskList')} title="Task list">
        <ListTodo className="w-4 h-4" />
      </ToolBtn>

      <Divider />

      {/* Blocks */}
      <ToolBtn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} title="Blockquote">
        <Quote className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive('codeBlock')} title="Code block">
        <Code className="w-4 h-4" />
      </ToolBtn>
      <ToolBtn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Horizontal rule">
        <Minus className="w-4 h-4" />
      </ToolBtn>

      <Divider />

      {/* Link, Image, Table */}
      <LinkButton editor={editor} />
      <ImageButton editor={editor} />
      <TableButton editor={editor} />

      <Divider />

      {/* Clear formatting */}
      <ToolBtn onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()} title="Clear formatting">
        <RemoveFormatting className="w-4 h-4" />
      </ToolBtn>
    </div>
  )
}

// ─── Editor ───────────────────────────────────────────────────────────────────

export function RichTextEditor({ value, onChange, placeholder = 'Start typing...', maxLength }: RichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: true,
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Underline,
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Link.configure({ openOnClick: false, HTMLAttributes: { class: 'text-max-teal underline cursor-pointer' } }),
      Image.configure({ HTMLAttributes: { class: 'max-w-full rounded-lg my-2' } }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      TaskList,
      TaskItem.configure({ nested: true }),
      Subscript,
      Superscript,
      ...(maxLength ? [CharacterCount.configure({ limit: maxLength })] : []),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: 'prose prose-sm dark:prose-invert max-w-none min-h-[140px] max-h-[400px] overflow-y-auto px-4 py-3 focus:outline-none',
      }
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  })

  // Sync external value on initial load only
  const initialized = React.useRef(false)
  React.useEffect(() => {
    if (editor && value && !initialized.current) {
      editor.commands.setContent(value)
      initialized.current = true
    }
  }, [editor, value])

  const charCount = editor?.storage.characterCount?.characters?.() ?? 0

  return (
    <div className="rounded-lg border border-border bg-background flex flex-col shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-max-teal focus-within:border-transparent transition-shadow">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
      {maxLength && (
        <div className="px-3 py-1 text-xs text-muted-foreground text-right border-t border-border bg-muted/30">
          {charCount} / {maxLength}
        </div>
      )}
    </div>
  )
}
