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
    // Stub handles for PR 3. PR 4 will implement actual autosave.
    const handleUpdateContent = (content: string) => {
        console.log("Updating content...", content.length);
    };

    const handleUpdateTitle = (title: string) => {
        console.log("Updating title...", title);
    };

    const handleUpdateColor = (color: string) => {
        console.log("Updating color...", color);
    };

    return (
        <div className="w-full max-w-3xl bg-[#fdfbf7] min-h-[800px] shadow-lg relative border border-neutral-200">
            {/* Red left margin line */}
            <div className="absolute left-10 md:left-16 top-0 bottom-0 w-px bg-red-400 opacity-60"></div>
            <div className="absolute left-11 md:left-[68px] top-0 bottom-0 w-px bg-red-400 opacity-60"></div>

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
