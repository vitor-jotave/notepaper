import { Head } from '@inertiajs/react';
import { NotebookPage } from '@/components/Notebook/NotebookPage';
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
        title: 'Caderno',
        href: '/notes',
    },
];

export default function Index({ notes, currentNoteId }: Props) {
    const currentNote = notes.find((note) => note.id === currentNoteId) || null;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Caderno" />
            <div className="flex h-[calc(100vh-theme(spacing.16))] w-full overflow-hidden">
                {/* Main Notebook Area */}
                <div className="flex-1 bg-white dark:bg-neutral-900 h-full overflow-y-auto p-4 md:p-8 flex justify-center">
                    {currentNote ? (
                        <NotebookPage key={currentNote.id} note={currentNote} />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                            <h2 className="text-xl font-medium mb-2">Meu Caderno Digital</h2>
                            <p>Selecione uma nota na barra lateral ou crie uma nova para começar a escrever.</p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
