import { Link, useForm, usePage } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuAction
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';

interface Note {
    id: string;
    title: string | null;
    updated_at: string;
}

export function NavNotebook() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { props } = usePage<any>();
    const notes: Note[] = props.notes || [];
    const { isCurrentUrl } = useCurrentUrl();
    const { post, processing } = useForm({});
    const deleteForm = useForm({});

    const createNote = () => {
        post('/notes');
    };

    const deleteNote = (e: React.MouseEvent, id: string) => {
        e.preventDefault();
        if (confirm('Tem certeza que deseja apagar esta nota?')) {
            deleteForm.delete(`/notes/${id}`);
        }
    };

    return (
        <SidebarGroup className="group-data-[collapsible=icon]:hidden px-2 py-0">
            <div className="flex items-center justify-between mb-1 pr-2">
                <SidebarGroupLabel className="mb-0 text-sidebar-foreground/70">Caderno</SidebarGroupLabel>
                <button
                    onClick={createNote}
                    disabled={processing}
                    className="p-1 h-6 w-6 rounded-md hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-50 flex items-center justify-center text-sidebar-foreground/70 transition-colors"
                    title="Nova Nota"
                >
                    <Plus className="w-4 h-4" />
                </button>
            </div>

            <SidebarMenu>
                {notes.length === 0 ? (
                    <div className="text-sm text-center text-muted-foreground p-4">
                        Nenhuma nota ainda.
                    </div>
                ) : (
                    notes.map((note) => {
                        const href = `/notes/${note.id}`;
                        const isActive = isCurrentUrl(href);

                        return (
                            <SidebarMenuItem key={note.id}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={isActive}
                                    tooltip={note.title || 'Sem título'}
                                    className={`transition-colors !bg-transparent ${isActive ? '!bg-black/5 dark:!bg-white/5 text-sidebar-foreground font-medium' : 'text-sidebar-foreground/80 hover:!bg-black/5 dark:hover:!bg-white/5 hover:text-sidebar-foreground'}`}
                                >
                                    <Link href={href} prefetch>
                                        <span>{note.title || 'Sem título'}</span>
                                    </Link>
                                </SidebarMenuButton>
                                <SidebarMenuAction
                                    showOnHover
                                    onClick={(e) => deleteNote(e, note.id)}
                                    title="Apagar nota"
                                    className="hover:bg-destructive hover:text-destructive-foreground hover:bg-opacity-20"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </SidebarMenuAction>
                            </SidebarMenuItem>
                        );
                    })
                )}
            </SidebarMenu>
        </SidebarGroup>
    );
}
