import { Bold, Italic, Underline, List, ListOrdered } from 'lucide-react';

import { createPortal } from 'react-dom';

interface EditorToolbarProps {
    onFormat: (command: string, value?: string) => void;
}

export function EditorToolbar({ onFormat }: EditorToolbarProps) {
    const portalNode = typeof document !== 'undefined' ? document.getElementById('editor-toolbar-portal') : null;

    const toolbarContent = (
        <div className="flex items-center w-full justify-start gap-1 text-neutral-500 -ml-2">
            <button
                type="button"
                onClick={() => onFormat('bold')}
                className="p-2 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                title="Bold (Cmd+B)"
            >
                <Bold className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={() => onFormat('italic')}
                className="p-2 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                title="Italic (Cmd+I)"
            >
                <Italic className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={() => onFormat('underline')}
                className="p-2 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                title="Underline (Cmd+U)"
            >
                <Underline className="w-4 h-4" />
            </button>

            <div className="w-px h-4 bg-neutral-200 dark:bg-neutral-700 mx-2"></div>

            <button
                type="button"
                onClick={() => onFormat('insertUnorderedList')}
                className="p-2 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                title="Bullet List"
            >
                <List className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={() => onFormat('insertOrderedList')}
                className="p-2 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                title="Numbered List"
            >
                <ListOrdered className="w-4 h-4" />
            </button>
        </div>
    );

    if (!portalNode) {
        return null;
    }

    return createPortal(toolbarContent, portalNode);
}
