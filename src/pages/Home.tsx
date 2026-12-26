import { LinkCard } from '../components/LinkCard';

interface LinkSite {
  name: string;
  url: string;
}

const SITES: readonly LinkSite[] = [
  { name: 'Patrick Petrushonis', url: 'https://patrickpetrushonis.com/' },
  { name: 'Eidetus', url: 'https://eidetus.com/' },
  { name: 'Nine Lives Ikigai', url: 'https://ninelivesikigai.org/' },
  { name: 'PETLIA', url: 'https://petlia.net/' },
];

const Home = () => (
  <div className="content">
    <h1 className="visually-hidden">Patrick Petrushonis</h1>
    <div className="dashboard">
      <div className="flex-content">
        {SITES.map(({ name, url }) => (
          <LinkCard key={url} name={name} url={url} />
        ))}
      </div>
    </div>
  </div>
);

export default Home;
