import { LinkCard } from './components/LinkCard';
import { ThemeToggle } from './components/ThemeToggle';
import { THEME_TOGGLE } from './utils/theme';

interface LinkSite {
  name: string;
  url: string;
}

const SITES: readonly LinkSite[] = [
  { name: 'Patrick Petrushonis', url: 'https://patrickpetrushonis.com/' },
  { name: 'Eidetus', url: 'https://eidetus.com/' },
  { name: 'Nine Lives Ikigai', url: 'https://ninelivesikigai.org/' },
  { name: 'Petlia', url: 'https://petlia.net/' },
];

export default function App() {
  return (
    <div className="main-container">
      {THEME_TOGGLE && <ThemeToggle />}
      <main className="main-content">
        <div className="section__content">
          <h1>Patrick Petrushonis</h1>
          <div className="flex-content">
            {SITES.map(({ name, url }) => (
              <LinkCard key={url} name={name} url={url} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
