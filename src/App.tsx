interface LinkSite {
  name: string
  url: string
}

// Browsers do not report a frame blocked by X-Frame-Options or CSP frame-ancestors
// to the embedding page, so every card shows its open link whether or not the frame loads.
const SITES: readonly LinkSite[] = [
  { name: 'Patrick Petrushonis', url: 'https://patrickpetrushonis.com/' },
  { name: 'Eidetus', url: 'https://eidetus.com/' },
  { name: 'Nine Lives Ikigai', url: 'https://ninelivesikigai.org/' },
  { name: 'Petlia', url: 'https://petlia.net/' },
]

export default function App() {
  return (
    <div className="main-container">
      <main className="main-content">
        <div className="section__content">
          <h1>Patrick Petrushonis</h1>
          <div className="flex-content">
            {SITES.map(({ name, url }) => (
              <article key={url} className="flex__small--12 flex__large--6 flex__wide--4">
                <div className="link-card">
                  <div className="link-card__bar">
                    <h2 className="link-card__title">{name}</h2>
                    <a className="link-card__open" href={url}>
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
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
