// Keep a plain-text directory alongside the interactive gallery so every
// project's description and destination is available in the initial HTML.
export default function ProjectDirectory({ items, label }) {
  return (
    <details className="project-directory">
      <summary>Browse all {label} with descriptions and links</summary>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <a href={item.href} target="_blank" rel="noopener noreferrer">{item.action || `Explore ${item.title}`} <span aria-hidden="true">↗</span></a>
          </li>
        ))}
      </ul>
    </details>
  );
}
