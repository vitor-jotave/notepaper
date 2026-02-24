import { router } from '@inertiajs/react';
import { useRef, useState, useCallback } from 'react';
import { NotebookEditor } from './NotebookEditor';

interface Note {
    id: string;
    title: string | null;
    content: string | null;
    default_color: string | null;
    updated_at: string;
}

interface Props {
    note: Note;
}

export function NotebookPage({ note }: Props) {
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const noteDataRef = useRef({
        title: note.title,
        content: note.content,
        default_color: note.default_color,
    });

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

    // Format the date
    const dateObj = new Date(note.updated_at);
    const dateString = dateObj.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    const timeString = dateObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="w-full max-w-4xl min-h-full relative mx-auto my-4">
            {/* Header info / Save Status Indicator */}
            <div className="flex items-center justify-end mb-8 gap-4">
                <div className="text-xs font-medium text-neutral-400 font-sans min-w-[60px] text-right">
                    {saveStatus === 'saving' && <span className="animate-pulse">Salvando...</span>}
                    {saveStatus === 'saved' && <span className="text-green-600/70">Salvo</span>}
                </div>
                <div className="text-sm font-medium text-neutral-400 font-sans">
                    {dateString} às {timeString}
                </div>
            </div>

            <div className="w-full h-full flex flex-col font-sans">
                <NotebookEditor
                    note={note}
                    onUpdateContent={handleUpdateContent}
                    onUpdateTitle={handleUpdateTitle}
                    onUpdateColor={handleUpdateColor}
                />
            </div>
        </div>
    );
}

