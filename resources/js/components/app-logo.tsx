export default function AppLogo() {
    return (
        <>
            <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-md group-data-[state=expanded]:hidden">
                <span className="flex items-baseline leading-none text-neutral-100 dark:text-neutral-900">
                    <span className="font-sans font-bold text-base">P</span>
                    <span className="font-handwriting text-l ml-[-3px] font-medium">N</span>
                </span>
            </div>
            <div className="grid flex-1 text-left group-data-[state=collapsed]:hidden">
                <span className="mb-0.5 truncate leading-none flex items-baseline text-sidebar-foreground">
                    <span className="font-sans font-bold text-xl tracking-tight">Paper</span>
                    <span className="font-handwriting text-3xl ml-[-1px] font-medium">Note</span>
                </span>
            </div>
        </>
    );
}
