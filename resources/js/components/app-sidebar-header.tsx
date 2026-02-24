export function AppSidebarHeader() {
    return (
        <header className="flex h-16 shrink-0 w-full items-center justify-center gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div id="editor-toolbar-portal" className="flex items-center w-full max-w-4xl px-4"></div>
        </header>
    );
}
