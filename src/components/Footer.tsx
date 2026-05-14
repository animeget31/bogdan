export function Footer() {
  return (
    <footer className="relative border-t border-border overflow-hidden">
      {/* Massive footer wordmark */}
      <div className="absolute inset-x-0 -bottom-8 lg:-bottom-16 z-0 pointer-events-none">
        <div className="font-display text-[22vw] uppercase text-outline leading-none text-center select-none">
          Valko · CLE
        </div>
      </div>

      <div className="relative z-10 px-6 lg:px-12 py-20 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid md:grid-cols-3 gap-10 mb-20">
            <div>
              <div className="font-display text-3xl uppercase tracking-wider">
                <span className="text-primary">B</span>VALKO
              </div>
              <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
                Local brand builder. Three businesses. One playbook. Built in Cleveland.
              </p>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4">Navigate</div>
              <div className="flex flex-col gap-2 text-sm uppercase tracking-widest">
                <a href="#about" className="hover:text-primary transition-colors">About</a>
                <a href="#offers" className="hover:text-primary transition-colors">Offers</a>
                <a href="#proof" className="hover:text-primary transition-colors">Results</a>
                <a href="#method" className="hover:text-primary transition-colors">Method</a>
                <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4">Find me</div>
              <div className="flex flex-col gap-2 text-sm">
                <a href="https://www.instagram.com/bigcameraguy_/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">@bigcameraguy_</a>
                <a href="https://www.instagram.com/whiteboxcle/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">@whiteboxcle</a>
                <a href="https://www.instagram.com/garagecleanoutcle/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">@garagecleanoutcle</a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-border text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            <div>© {new Date().getFullYear()} Bogdan Valko · All rights reserved</div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Built in Cleveland · 216
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
