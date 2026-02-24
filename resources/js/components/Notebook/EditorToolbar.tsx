import { Bold, Italic } from 'lucide-react';
import { cn } from '@/lib/utils';

export const COLORS = {
    blue: '#0014a8',
    black: '#2b2b2b',
    red: '#d92121',
};

interface EditorToolbarProps {
    defaultColor: string;
    onColorChange: (color: string) => void;
    onFormat: (command: string, value?: string) => void;
}

export function EditorToolbar({ defaultColor, onColorChange, onFormat }: EditorToolbarProps) {
    const applyColor = (color: string) => {
        onColorChange(color);
        // We try to apply foreColor to any selected text
        onFormat('foreColor', color);
    };

    return (
        <div className="flex items-center gap-2 mb-4 p-2 bg-neutral-100 rounded-lg border border-neutral-200">
            <button
                type="button"
                onClick={() => onFormat('bold')}
                className="p-1.5 rounded-md hover:bg-neutral-200 text-neutral-700 transition-colors"
                title="Bold (Cmd+B)"
            >
                <Bold className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={() => onFormat('italic')}
                className="p-1.5 rounded-md hover:bg-neutral-200 text-neutral-700 transition-colors"
                title="Italic (Cmd+I)"
            >
                <Italic className="w-4 h-4" />
            </button>

            <div className="w-px h-5 bg-neutral-300 mx-1"></div>

            <div className="flex items-center gap-1">
                <button
                    type="button"
                    onClick={() => applyColor(COLORS.blue)}
                    className={cn(
                        "w-6 h-6 rounded-full border-2 transition-transform",
                        defaultColor === COLORS.blue ? "border-blue-300 scale-110" : "border-transparent"
                    )}
                    style={{ backgroundColor: COLORS.blue }}
                    title="Blue Pen"
                ></button>
                <button
                    type="button"
                    onClick={() => applyColor(COLORS.black)}
                    className={cn(
                        "w-6 h-6 rounded-full border-2 transition-transform",
                        defaultColor === COLORS.black ? "border-neutral-400 scale-110" : "border-transparent"
                    )}
                    style={{ backgroundColor: COLORS.black }}
                    title="Black Pen"
                ></button>
                <button
                    type="button"
                    onClick={() => applyColor(COLORS.red)}
                    className={cn(
                        "w-6 h-6 rounded-full border-2 transition-transform",
                        defaultColor === COLORS.red ? "border-red-300 scale-110" : "border-transparent"
                    )}
                    style={{ backgroundColor: COLORS.red }}
                    title="Red Pen"
                ></button>
            </div>
        </div>
    );
}
