export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8 relative z-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-muted-foreground text-sm font-mono">
          © {new Date().getFullYear()} Lakkamsetti Harshini.
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          Built with <span className="text-accent animate-pulse">passion</span> and precision.
        </div>
      </div>
    </footer>
  );
}
