import { NAV_LINKS } from '@/lib/site-content'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-2 text-lg">
              <span
                className="inline-block h-2 w-2 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span className="font-medium">Aurora</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Cinematic specialty coffee. Roasted with precision, served as a
              ritual worth slowing down for.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-medium">Site</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Aurora Coffee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
