import { useCallback, useEffect, useRef, useState } from 'react';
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

const LINE_HEIGHT = 35; // Must match CSS line-height

export function NotebookEditor({ note, onUpdateContent, onUpdateTitle }: NotebookEditorProps) {
    const editorRef = useRef<HTMLDivElement>(null);
    const gutterRef = useRef<HTMLDivElement>(null);
    const [title, setTitle] = useState(note.title || '');

    // Calculate visual line count and update the gutter
    const updateLineNumbers = useCallback(() => {
        if (!editorRef.current || !gutterRef.current) return;

        const editorHeight = editorRef.current.scrollHeight;
        const lineCount = Math.max(1, Math.round(editorHeight / LINE_HEIGHT));

        // Build line numbers HTML
        let numbersHtml = '';
        for (let i = 1; i <= lineCount; i++) {
            numbersHtml += `<div style="height:${LINE_HEIGHT}px;line-height:${LINE_HEIGHT}px">${i}</div>`;
        }
        gutterRef.current.innerHTML = numbersHtml;
    }, []);

    // Load initial content exactly once when the component mounts
    // We rely on the parent providing key={note.id} to remount when switching notes
    useEffect(() => {
        // Ensure default paragraph separator is <p> to guarantee block spacing
        document.execCommand('defaultParagraphSeparator', false, 'p');

        if (editorRef.current) {
            let initialContent = note.content ? note.content.trim() : '';
            // Wrap in paragraph if it's plainly empty or raw text
            if (!initialContent.startsWith('<')) {
                initialContent = `<p>${initialContent || '<br>'}</p>`;
            }
            editorRef.current.innerHTML = initialContent;
        }

        // Initial line number calculation (after a tick so the browser has laid out)
        requestAnimationFrame(updateLineNumbers);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Re-calculate line numbers on window resize
    useEffect(() => {
        const handleResize = () => updateLineNumbers();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [updateLineNumbers]);

    // Handle typing in the editor
    const handleInput = () => {
        if (editorRef.current) {
            onUpdateContent(editorRef.current.innerHTML);
            updateLineNumbers();
        }
    };

    // Prevent editor from remaining completely unwrapped on backspace
    const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Backspace' || e.key === 'Delete') {
            if (editorRef.current && (editorRef.current.innerHTML.trim() === '' || editorRef.current.innerHTML === '<br>')) {
                editorRef.current.innerHTML = '<p><br></p>';
            }
        }
    };

    // Handle pasting — insert as plain text so the browser handles line breaks
    const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
        e.preventDefault();

        const text = e.clipboardData.getData('text/plain');
        if (!text) return;

        document.execCommand('insertText', false, text);
    };

    // Handle Title edits
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
        onUpdateTitle(e.target.value);
    };

    // Handle Title Enter key
    const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (editorRef.current) {
                editorRef.current.focus();
            }
        }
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
        <div className="flex flex-col h-full z-20 relative">
            <EditorToolbar onFormat={handleFormat} />

            <input
                type="text"
                className="w-full text-4xl font-bold font-sans tracking-tight bg-transparent border-none outline-none focus:ring-0 px-0 py-2 mb-6 placeholder-neutral-300 dark:placeholder-neutral-700 text-neutral-900 dark:text-neutral-50"
                placeholder="Título"
                value={title}
                onChange={handleTitleChange}
                onKeyDown={handleTitleKeyDown}
            />

            <div className="flex flex-1 w-full min-h-[500px]">
                {/* Line number gutter */}
                <div
                    ref={gutterRef}
                    className="shrink-0 w-10 text-right pr-3 select-none text-[0.8rem] font-medium"
                    style={{ color: 'color-mix(in srgb, currentColor 30%, transparent)' }}
                    aria-hidden="true"
                />

                {/* Editor content */}
                <div
                    ref={editorRef}
                    contentEditable
                    onInput={handleInput}
                    onKeyUp={handleKeyUp}
                    onPaste={handlePaste}
                    className="flex-1 w-full outline-none text-neutral-900 dark:text-neutral-50 text-[16px] editor-content-lined"
                    style={{ lineHeight: `${LINE_HEIGHT}px` }}
                />
            </div>
        </div>
    );
}
