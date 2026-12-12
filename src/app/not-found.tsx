export default function NotFoundPage() {
  return (
    <main id="main-content" tabIndex={-1} className="flex min-h-screen items-center px-5 sm:px-8 lg:px-14">
      <div className="max-w-xl">
        <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-secondary">404</p>
        <h1 className="mt-3 font-heading text-5xl text-foreground">This page is not in orbit.</h1>
        <p className="mt-4 text-[17px] leading-relaxed text-foreground">
          Project pages moved. Every project now links straight to its source or live site from the home page.
        </p>
        <a href="/#work" className="mt-6 inline-flex h-11 items-center rounded-md bg-accent px-5 font-medium text-accent-foreground hover:bg-foreground">
          Back to the work
        </a>
      </div>
    </main>
  );
}
