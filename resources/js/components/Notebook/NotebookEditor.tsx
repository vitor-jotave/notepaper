import { useEffect, useRef, useState } from 'react';
import { EditorToolbar } from './EditorToolbar';

interface Note {
    id: string;
    title: string | null;
    content: string | null;
}

interface NotebookEditorProps {
    note: Note;
    onUpdateContent: (content: string) => void;
    onUpdateTitle: (title: string) => void;
    onUpdateColor: (color: string) => void; // Keeping prop to avoid breaking NotebookPage, though unused
}

export function NotebookEditor({ note, onUpdateContent, onUpdateTitle }: NotebookEditorProps) {
    const editorRef = useRef<HTMLDivElement>(null);
    const [title, setTitle] = useState(note.title || '');

    // Load initial content exactly once when the component mounts
    // We rely on the parent providing key={note.id} to remount when switching notes
    useEffect(() => {
        if (editorRef.current) {
            editorRef.current.innerHTML = note.content || '';
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Handle typing in the editor
    const handleInput = () => {
        if (editorRef.current) {
            onUpdateContent(editorRef.current.innerHTML);
        }
    };

    // Handle Title edits
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
        onUpdateTitle(e.target.value);
    };

    // Execute rich text formatting
    const handleFormat = (command: string, value?: string) => {
        document.execCommand(command, false, value);
        if (editorRef.current) {
            editorRef.current.focus();
            handleInput(); // Trigger a save after formatting
        }
    };

    // Apply keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
                e.preventDefault();
                handleFormat('bold');
            }
            if ((e.metaKey || e.ctrlKey) && e.key === 'i') {
                e.preventDefault();
                handleFormat('italic');
            }
            if ((e.metaKey || e.ctrlKey) && e.key === 'u') {
                e.preventDefault();
                handleFormat('underline');
            }
        };

        const editorElement = editorRef.current;
        if (editorElement) {
            editorElement.addEventListener('keydown', handleKeyDown);
            return () => editorElement.removeEventListener('keydown', handleKeyDown);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col h-full z-20 relative px-4">
            <EditorToolbar onFormat={handleFormat} />

            <input
                type="text"
                className="w-full text-4xl font-semibold bg-transparent border-none outline-none focus:ring-0 px-0 py-2 mb-6 placeholder-neutral-300 dark:placeholder-neutral-700 text-neutral-900 dark:text-neutral-50"
                placeholder="Título"
                value={title}
                onChange={handleTitleChange}
            />

            <div
                ref={editorRef}
                contentEditable
                onInput={handleInput}
                className="flex-1 w-full outline-none prose prose-neutral dark:prose-invert max-w-none prose-p:leading-relaxed prose-headings:font-medium prose-headings:text-neutral-900 dark:prose-headings:text-neutral-50 min-h-[500px]"
            />
        </div>
    );
}
