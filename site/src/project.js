// Facts about the project that the site shows. They are written here and nowhere else.
// An address that is still empty is never shown, not even as a dead link.
import pack from '../../packages/terzicon/package.json' with { type: 'json' };

const env = globalThis.process?.env ?? {};

export const project = {
  name: 'Terzicon',
  version: pack.version,
  license: 'MIT',
  author: 'Burak Reis',
  /** Address of the GitHub repository, such as https://github.com/owner/name */
  repository: env.REPOSITORY_URL || pack.repository.url.replace(/^git\+|\.git$/g, ''),
  /** Address of this site, such as https://example.com */
  site: env.SITE_URL || pack.homepage,
};

/** Links into the repository; empty when there is none yet. */
export const repositoryLinks = project.repository
  ? {
      home: project.repository,
      changelog: `${project.repository}/blob/main/CHANGELOG.md`,
      requestIcon: `${project.repository}/issues/new?template=icon-request.yml`,
    }
  : null;
