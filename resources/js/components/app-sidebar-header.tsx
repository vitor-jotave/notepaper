export function AppSidebarHeader() {
    return (
        <header className="flex h-16 shrink-0 w-full items-center border-b border-sidebar-border/50 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 bg-white dark:bg-neutral-900">
            <div className="flex w-full h-full items-center justify-center px-4 md:px-8">
                <div id="editor-toolbar-portal" className="flex items-center w-full max-w-4xl"></div>
            </div>
        </header>
    );
}
