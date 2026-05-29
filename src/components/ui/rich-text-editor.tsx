'use client'

import React from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Bold, Italic, List, ListOrdered, Quote, Heading2 } from 'lucide-react'

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) {
    return null
  }

  const toggleStyle = (action: () => void) => (e: React.MouseEvent) => {
    e.preventDefault()
    action()
  }

  return (
    <div className="border-b border-border p-2 flex flex-wrap gap-1 bg-muted/50 rounded-t-lg">
      <button
        onClick={toggleStyle(() => editor.chain().focus().toggleBold().run())}
        className={`p-1.5 rounded hover:bg-muted transition-colors ${editor.isActive('bold') ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}
        title="Bold"
      >
        <Bold className="w-4 h-4" />
      </button>
      <button
        onClick={toggleStyle(() => editor.chain().focus().toggleItalic().run())}
        className={`p-1.5 rounded hover:bg-muted transition-colors ${editor.isActive('italic') ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}
        title="Italic"
      >
        <Italic className="w-4 h-4" />
      </button>
      <div className="w-px h-4 bg-border self-center mx-1" />
      <button
        onClick={toggleStyle(() => editor.chain().focus().toggleHeading({ level: 2 }).run())}
        className={`p-1.5 rounded hover:bg-muted transition-colors ${editor.isActive('heading', { level: 2 }) ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}
        title="Heading 2"
      >
        <Heading2 className="w-4 h-4" />
      </button>
      <button
        onClick={toggleStyle(() => editor.chain().focus().toggleBulletList().run())}
        className={`p-1.5 rounded hover:bg-muted transition-colors ${editor.isActive('bulletList') ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}
        title="Bullet List"
      >
        <List className="w-4 h-4" />
      </button>
      <button
        onClick={toggleStyle(() => editor.chain().focus().toggleOrderedList().run())}
        className={`p-1.5 rounded hover:bg-muted transition-colors ${editor.isActive('orderedList') ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}
        title="Ordered List"
      >
        <ListOrdered className="w-4 h-4" />
      </button>
      <button
        onClick={toggleStyle(() => editor.chain().focus().toggleBlockquote().run())}
        className={`p-1.5 rounded hover:bg-muted transition-colors ${editor.isActive('blockquote') ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}
        title="Quote"
      >
        <Quote className="w-4 h-4" />
      </button>
    </div>
  )
}

export function RichTextEditor({ value, onChange, placeholder = 'Start typing...' }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3]
        }
      })
    ],
    content: value,
    editorProps: {
      attributes: {
        class: 'prose prose-sm dark:prose-invert prose-p:my-1 prose-headings:my-2 prose-ul:my-1 prose-ol:my-1 max-w-none min-h-[120px] max-h-[300px] overflow-y-auto px-4 py-3 focus:outline-none',
        placeholder: placeholder
      }
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    }
  })

  // Synchronize external value changes only if it comes from an initial load
  React.useEffect(() => {
    if (editor && value && editor.getHTML() !== value) {
      editor.commands.setContent(value)
    }
  }, [editor, value])

  return (
    <div className="rounded-lg border border-border bg-background flex flex-col shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-max-teal focus-within:border-transparent transition-shadow">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  )
}
