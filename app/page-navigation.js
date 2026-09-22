const pages = [
  ['local', 'Around here'], ['local-projects', 'Local projects'],
  ['web3-ai', 'Further out'], ['projects', 'Work'],
  ['experiments', 'Experiments'], ['contact', 'Contact'],
];

export default function PageNavigation() {
  return <nav className="page-navigation" aria-label="Site sections">
    {pages.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}
  </nav>;
}
