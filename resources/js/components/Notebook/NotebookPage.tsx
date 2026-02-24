import { router } from '@inertiajs/react';
import { useEffect, useRef, useState, useCallback } from 'react';
import { NotebookEditor } from './NotebookEditor';

interface Note {
    id: string;
    title: string | null;
    content: string | null;
    default_color: string | null;
}

interface Props {
    note: Note;
}

export function NotebookPage({ note }: Props) {
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Current state refs to ensure debounced function gets the latest data
    const noteDataRef = useRef({
        title: note.title,
        content: note.content,
        default_color: note.default_color,
    });

    // Update refs when props change (e.g. from switching notes)
    useEffect(() => {
        noteDataRef.current = {
            title: note.title,
            content: note.content,
            default_color: note.default_color,
        };
        setSaveStatus('idle');
    }, [note.id]);

    const performSave = useCallback(() => {
        setSaveStatus('saving');

        router.put(`/notes/${note.id}`, noteDataRef.current, {
            preserveState: true,
            preserveScroll: true,
            onSuccess: () => {
                setSaveStatus('saved');
                setTimeout(() => setSaveStatus('idle'), 2000);
            },
            onError: () => {
                setSaveStatus('idle');
                console.error("Failed to save note.");
            }
        });
    }, [note.id]);

    const debouncedSave = useCallback(() => {
        setSaveStatus('saving');
        if (saveTimeoutRef.current) {
            clearTimeout(saveTimeoutRef.current);
        }
        saveTimeoutRef.current = setTimeout(() => {
            performSave();
        }, 1000);
    }, [performSave]);

    const handleUpdateContent = (content: string) => {
        noteDataRef.current.content = content;
        debouncedSave();
    };

    const handleUpdateTitle = (title: string) => {
        noteDataRef.current.title = title;
        debouncedSave();
    };

    const handleUpdateColor = (color: string) => {
        noteDataRef.current.default_color = color;
        debouncedSave();
    };

    return (
        <div className="w-full max-w-3xl bg-[#fdfbf7] min-h-[800px] shadow-lg relative border border-neutral-200">
            {/* Red left margin line */}
            <div className="absolute left-10 md:left-16 top-0 bottom-0 w-px bg-red-400 opacity-60"></div>
            <div className="absolute left-11 md:left-[68px] top-0 bottom-0 w-px bg-red-400 opacity-60"></div>

            {/* Save Status Indicator */}
            <div className="absolute top-4 right-6 pt-2 z-20 text-xs font-medium text-neutral-400">
                {saveStatus === 'saving' && <span className="animate-pulse">Saving...</span>}
                {saveStatus === 'saved' && <span className="text-green-600/70">Saved</span>}
            </div>

            <div className="pl-16 md:pl-24 pr-8 py-12 relative z-10 w-full h-full flex flex-col">
                <NotebookEditor
                    note={note}
                    onUpdateContent={handleUpdateContent}
                    onUpdateTitle={handleUpdateTitle}
                    onUpdateColor={handleUpdateColor}
                />
            </div>

            {/* Notebook lined paper styling will be expanded in PR 5 */}
        </div>
    );
}

