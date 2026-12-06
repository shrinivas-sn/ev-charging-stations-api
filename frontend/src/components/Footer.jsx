import React from 'react';
import { Link } from 'react-router-dom';
import identity from '../content/identity.json';
import { useDataset } from '../lib/dataset';

export default function Footer() {
  const dataset = useDataset();
  const { person, project } = identity;

  return (
    <footer className="mt-12 border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-10 gap-y-1 px-4 py-4 text-sm text-ink-muted sm:px-6">
        <div className="min-w-0 max-w-3xl">
          <p className="font-medium text-ink">
            Built and maintained by{' '}
            <a href={person.url} className="underline decoration-line-strong hover:decoration-ink">
              {person.name}
            </a>
          </p>
          <p className="mt-1 leading-relaxed">{dataset.attribution} Code licensed under MIT.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5">
          <Link to="/about" className="py-1.5 hover:text-ink">
            About &amp; contact
          </Link>
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="py-1.5 hover:text-ink">
            Source on GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
