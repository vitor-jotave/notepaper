import { Head } from '@inertiajs/react';
import { NotebookPage } from '@/components/Notebook/NotebookPage';
import { NotesSidebar } from '@/components/Notebook/NotesSidebar';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

interface Note {
    id: string;
    title: string | null;
    content: string | null;
    default_color: string | null;
    updated_at: string;
}

interface Props {
    notes: Note[];
    currentNoteId: string | null;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Notebook',
        href: '/notes',
    },
];

export default function Index({ notes, currentNoteId }: Props) {
    const currentNote = notes.find((note) => note.id === currentNoteId) || null;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Notebook" />
            <div className="flex h-[calc(100vh-theme(spacing.16))] w-full overflow-hidden">
                {/* Fixed sidebar for notes navigation */}
                <div className="w-64 flex-shrink-0 border-r border-sidebar-border bg-sidebar h-full overflow-y-auto hidden md:block">
                    <NotesSidebar notes={notes} currentNoteId={currentNoteId} />
                </div>

                {/* Main Notebook Area */}
                <div className="flex-1 bg-neutral-100 dark:bg-neutral-900 h-full overflow-y-auto p-4 md:p-8 flex justify-center">
                    {currentNote ? (
                        <NotebookPage note={currentNote} />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                            <h2 className="text-xl font-medium mb-2">My Digital Notebook</h2>
                            <p>Select a note from the sidebar or create a new one to start writing.</p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
