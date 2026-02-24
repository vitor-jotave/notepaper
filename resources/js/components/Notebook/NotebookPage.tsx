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
    return (
        <div className="w-full max-w-3xl bg-[#fdfbf7] min-h-[800px] shadow-lg relative border border-neutral-200">
            {/* Red left margin line */}
            <div className="absolute left-10 md:left-16 top-0 bottom-0 w-px bg-red-400 opacity-60"></div>
            <div className="absolute left-11 md:left-[68px] top-0 bottom-0 w-px bg-red-400 opacity-60"></div>

            <div className="pl-16 md:pl-24 pr-8 py-12 relative z-10 w-full h-full">
                {/* Temporary placeholder for PR 2 */}
                <h1 className="text-2xl font-bold mb-4">{note.title || 'Untitled'}</h1>
                <div className="text-gray-700">
                    <p>Editor will go here in PR 3 (ContentEditable).</p>
                    <p className="mt-4 text-sm text-gray-500">Note ID: {note.id}</p>
                </div>
            </div>

            {/* Notebook lined paper styling will be expanded in PR 5 */}
        </div>
    );
}
