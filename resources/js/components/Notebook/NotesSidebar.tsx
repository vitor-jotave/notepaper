import { Link, useForm } from '@inertiajs/react';
import { Plus, FileText, Trash2 } from 'lucide-react';

interface Note {
    id: string;
    title: string | null;
    updated_at: string;
}

interface Props {
    notes: Note[];
    currentNoteId: string | null;
}

export function NotesSidebar({ notes, currentNoteId }: Props) {
    const { post, processing } = useForm({});
    const deleteForm = useForm({});

    const createNote = () => {
        post('/notes');
    };

    const deleteNote = (e: React.MouseEvent, id: string) => {
        e.preventDefault();
        if (confirm('Are you sure you want to delete this page?')) {
            deleteForm.delete(`/notes/${id}`);
        }
    };

    return (
        <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
            <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
                <h3 className="font-semibold text-lg">My Notebook</h3>
                <button
                    onClick={createNote}
                    disabled={processing}
                    className="p-1.5 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground disabled:opacity-50"
                    title="New Page"
                >
                    <Plus className="w-5 h-5" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {notes.length === 0 ? (
                    <div className="text-sm text-center text-muted-foreground p-4">
                        No pages yet.
                    </div>
                ) : (
                    notes.map((note) => (
                        <div key={note.id} className={`group flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${currentNoteId === note.id ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium' : 'hover:bg-sidebar-accent/50 text-sidebar-foreground/80 hover:text-sidebar-foreground'}`}>
                            <Link href={`/notes/${note.id}`} className="flex-1 flex items-center truncate mr-2">
                                <FileText className="w-4 h-4 mr-2 flex-shrink-0 opacity-70" />
                                <span className="truncate">{note.title || 'Untitled'}</span>
                            </Link>

                            <button
                                onClick={(e) => deleteNote(e, note.id)}
                                className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-destructive hover:text-destructive-foreground transition-all"
                                title="Delete Page"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
