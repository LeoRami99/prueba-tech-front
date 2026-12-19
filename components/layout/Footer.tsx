import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";
import {
  BRAND_NAME,
  FOOTER_GROUPS,
  SOCIAL_LINKS,
  type SocialLink,
} from "@/data/navbar";
import BrandLogo from "@/components/ui/BrandLogo";
import FooterFilterLink from "@/components/layout/FooterFilterLink";

const SOCIAL_ICON_MAP: Record<
  SocialLink["platform"],
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  instagram: FaInstagram,
  facebook: FaFacebookF,
};

const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              aria-label={BRAND_NAME.full}
              className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <BrandLogo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Da oltre 75 anni punto di riferimento nella valutazione
              psicologica, nella psicometria clinica e nella formazione
              specialistica per professionisti.
            </p>

            {/* Redes sociales (iconos placeholder accesibles) */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-foreground">
                Seguici sui social
              </p>
              <ul className="mt-3 flex items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.platform];
                  return (
                    <li key={social.platform}>
                      <a
                        href={social.href}
                        aria-label={`${BRAND_NAME.full} su ${social.name}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground/85 transition-colors hover:border-accent hover:bg-primary hover:text-primary-foreground dark:bg-surface-muted dark:hover:border-accent dark:hover:bg-accent dark:hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <Icon className="h-4 w-4" aria-hidden={true} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-semibold text-foreground">
                  {group.title}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {group.links.map((link) => {
                    const linkClass =
                      "text-sm text-muted transition-colors hover:text-primary dark:hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

                    return (
                      <li key={link.label}>
                        {link.categoryFilter ? (
                          <FooterFilterLink
                            href={link.href}
                            label={link.label}
                            categoryFilter={link.categoryFilter}
                            className={linkClass}
                          />
                        ) : (
                          <a href={link.href} className={linkClass}>
                            {link.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © 2026 {BRAND_NAME.full} S.r.l. Tutti i diritti riservati.
          </p>
          <p>Via Fra&apos; Paolo Sarpi 7/A, 50136 Firenze · P.IVA 00421250481</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
