type SectionLink = { href: string; label: string };

export default function SectionNav({
  links,
  label = "On this page",
}: {
  links: SectionLink[];
  label?: string;
}) {
  return (
    <nav className="section-nav shell" aria-label={label}>
      <span aria-hidden="true">{label}</span>
      {links.map(({ href, label: text }) => <a key={href} href={href}>{text}</a>)}
    </nav>
  );
}
