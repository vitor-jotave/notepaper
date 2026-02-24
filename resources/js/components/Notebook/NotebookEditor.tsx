import { useEffect, useRef, useState } from 'react';
import { EditorToolbar, COLORS } from './EditorToolbar';

interface Note {
    id: string;
    title: string | null;
    content: string | null;
    default_color: string | null;
}

interface NotebookEditorProps {
    note: Note;
    onUpdateContent: (content: string) => void;
    onUpdateTitle: (title: string) => void;
    onUpdateColor: (color: string) => void;
}

export function NotebookEditor({ note, onUpdateContent, onUpdateTitle, onUpdateColor }: NotebookEditorProps) {
    const editorRef = useRef<HTMLDivElement>(null);
    const [title, setTitle] = useState(note.title || '');
    const [currentColor, setCurrentColor] = useState(note.default_color || COLORS.blue);

    // Load content when the note changes, avoiding re-renders while typing
    useEffect(() => {
        if (editorRef.current) {
            editorRef.current.innerHTML = note.content || '';
        }
        setTitle(note.title || '');
        setCurrentColor(note.default_color || COLORS.blue);
    }, [note.id]);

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
        // Need to focus back to the editor
        if (editorRef.current) {
            editorRef.current.focus();
            handleInput(); // Trigger a save after formatting
        }
    };

    // Handle default text color change
    const handleColorChange = (color: string) => {
        setCurrentColor(color);
        onUpdateColor(color);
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
        };

        const editorElement = editorRef.current;
        if (editorElement) {
            editorElement.addEventListener('keydown', handleKeyDown);
            return () => editorElement.removeEventListener('keydown', handleKeyDown);
        }
    }, []);

    // Also listen to enter to insert properly, or just let contentEditable do its thing.
    // For now, let contentEditable handle enters natively.

    return (
        <div className="flex flex-col h-full z-20 relative">
            <EditorToolbar
                defaultColor={currentColor}
                onColorChange={handleColorChange}
                onFormat={handleFormat}
            />

            <input
                type="text"
                className="w-full text-3xl font-bold bg-transparent border-none outline-none focus:ring-0 px-0 py-2 mb-4 placeholder-neutral-400"
                placeholder="Title"
                value={title}
                onChange={handleTitleChange}
            />

            <div
                ref={editorRef}
                contentEditable
                onInput={handleInput}
                className="flex-1 w-full outline-none leading-relaxed"
                style={{
                    color: currentColor,
                    minHeight: '400px',
                }}
            />
        </div>
    );
}
