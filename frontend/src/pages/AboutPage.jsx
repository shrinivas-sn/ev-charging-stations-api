import React, { useState } from 'react';
import about from '../content/about.json';
import identity from '../content/identity.json';

export default function AboutPage() {
  const { person, contact, project, portfolio = [] } = identity;
  const [selectedId, setSelectedId] = useState(contact.categories[0]?.id || 'bug');
  const selected = contact.categories.find((c) => c.id === selectedId) || contact.categories[0];

  const subject = encodeURIComponent(`[${project.slug}] ${selected.label}`);
  const body = encodeURIComponent(selected.fields.map((f) => `${f}:\n\n`).join(''));
  const mailHref = `mailto:${contact.primaryEmail}?subject=${subject}&body=${body}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <article className="rounded-xl border border-line bg-surface p-6 sm:p-8 break-words">
        <header className="border-b border-line pb-5 mb-6">
          <h1 className="text-2xl font-semibold leading-normal tracking-tight text-ink sm:text-3xl sm:leading-normal">
            {`About ${project.name}`}
          </h1>
          <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-ink-muted sm:text-base">
            {about.summary}
          </p>
        </header>

        <div className="space-y-6 text-sm leading-relaxed text-ink-muted sm:text-base">
          <section>
            <h2 className="text-lg font-semibold text-ink sm:text-xl mb-2">Why this API exists</h2>
            <p className="mb-2">{about.problem}</p>
            <p>{about.whyBuilt}</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink sm:text-xl mb-2">Who it is for</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              {about.audiences.map((audience) => (
                <li key={audience}>{audience}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink sm:text-xl mb-2">How the data is made</h2>
            <p className="mb-2">{about.howMade}</p>
            <p>
              {'Source: '}
              {project.sourceUrl ? (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line-strong hover:decoration-ink"
                >
                  {project.sourceName}
                </a>
              ) : (
                project.sourceName
              )}
              {project.sourceLicense ? ` — ${project.sourceLicense}` : ''}
            </p>
          </section>

          {Array.isArray(project.notProvided) && project.notProvided.length > 0 ? (
            <section>
              <h2 className="text-lg font-semibold text-ink sm:text-xl mb-2">What it does not cover</h2>
              <ul className="list-disc space-y-1.5 pl-5">
                {project.notProvided.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section>
            <h2 className="text-lg font-semibold text-ink sm:text-xl mb-2">Who built it</h2>
            <p>
              Built and maintained by{' '}
              <a
                href={person.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-line-strong hover:decoration-ink"
              >
                {person.name}
              </a>
              . The source code is public on{' '}
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-line-strong hover:decoration-ink"
              >
                GitHub
              </a>
              .
            </p>
          </section>

          <section>
            <h2 id="contact" className="text-lg font-semibold text-ink sm:text-xl mb-2">
              Contact and feedback
            </h2>
            <p className="mb-3">
              Choose a topic to pre-fill the email with the details needed to help, or report bugs publicly on GitHub.
            </p>

            <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Contact topics">
              {contact.categories.map((cat) => {
                const active = selected.id === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(cat.id)}
                    className={`rounded-md border px-3 py-1.5 text-sm font-semibold transition-colors ${
                      active
                        ? 'border-accent-border bg-accent text-ink'
                        : 'border-line bg-subtle text-ink hover:border-line-strong'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg border border-line bg-canvas p-4 sm:p-5">
              <p className="font-medium text-ink mb-1">{selected.when}</p>
              <p className="text-sm text-ink-muted mb-4">{`Include: ${selected.fields.join(' · ')}`}</p>
              <div className="mb-2.5 flex flex-wrap items-center gap-3 sm:gap-5">
                <a
                  className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink hover:bg-accent-hover"
                  href={mailHref}
                >
                  {`Email ${contact.primaryEmail}`}
                </a>
                <a
                  href={`${project.repo}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-ink underline decoration-line-strong hover:decoration-ink"
                >
                  Open a GitHub issue
                </a>
              </div>
              <p className="text-sm text-ink-muted">
                Backup email:{' '}
                <a
                  href={`mailto:${contact.secondaryEmail}`}
                  className="text-ink underline decoration-line-strong hover:decoration-ink"
                >
                  {contact.secondaryEmail}
                </a>
              </p>
            </div>
          </section>

          {portfolio.length > 0 ? (
            <section id="more-apis" aria-labelledby="more-apis-title">
              <h2 id="more-apis-title" className="text-lg font-semibold text-ink sm:text-xl mb-2">
                {`More free India data APIs by ${person.name}`}
              </h2>
              <ul className="list-disc space-y-1.5 pl-5">
                {portfolio.map((p) => (
                  <li key={p.portal}>
                    <a
                      href={p.portal}
                      className="font-medium text-ink underline decoration-line-strong hover:decoration-ink"
                    >
                      {p.name}
                    </a>
                    {` — ${p.oneLiner}`}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <p className="mt-6 text-sm text-ink-muted">{`Last updated: ${about.updated}`}</p>
      </article>
    </div>
  );
}
