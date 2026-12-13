interface LinkCardProps {
  name: string;
  url: string;
}

// A framed preview of a site with an open link. The grid classes size the card:
// one per row, two from $small-screen, four from $large-screen.
// Browsers do not report a frame blocked by X-Frame-Options or CSP frame-ancestors
// to the embedding page, so the open link shows whether or not the frame loads.
export function LinkCard({ name, url }: LinkCardProps) {
  return (
    <article className="flex__small--12 flex__large--6 flex__wide--3">
      <div className="link-card">
        <div className="link-card__bar">
          <h2 className="link-card__title">{name}</h2>
          <a
            className="link-card__open button button--primary"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open {new URL(url).hostname}
          </a>
        </div>
        <iframe
          src={url}
          title={`${name} preview`}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        />
      </div>
    </article>
  );
}
