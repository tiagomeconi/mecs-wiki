import type {ReactNode} from 'react';
import {useEffect} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import clsx from 'clsx';

import styles from './index.module.css';
import {
  setWikiSearchQuery,
  useInitialWikiSearchQuery,
  useWikiSearchResults,
} from '@site/src/search/wikiSearch';

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightedText({text, query}: {text: string; query: string}) {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return <>{text}</>;
  }

  const parts = text.split(new RegExp(`(${escapeRegExp(normalizedQuery)})`, 'gi'));

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === normalizedQuery.toLowerCase() ? (
          <mark className={styles.highlight} key={`${part}-${index}`}>
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

function HomepageHeader() {
  const location = useLocation();
  const initialQuery = new URLSearchParams(location.search).get('q');
  const {query, results} = useWikiSearchResults(4);
  const isSearching = query.trim().length > 0;

  useInitialWikiSearchQuery(initialQuery);
  useEffect(() => {
    return () => setWikiSearchQuery('');
  }, []);

  return (
    <header
      className={clsx(
        styles.heroBanner,
        isSearching && styles.heroBannerSearching,
      )}>
      <div className={styles.heroShell}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Wiki pessoal</span>
          <Heading as="h1" className={styles.heroTitle}>
            Encontre conteudos da Mec&apos;s Wiki
          </Heading>
          <p className={styles.heroSubtitle}>
            Projetos, infraestrutura, gestao e Linux organizados em uma base
            de conhecimento rapida de consultar.
          </p>
          <label className={styles.searchLabel} htmlFor="wiki-search">
            Buscar na wiki
          </label>
          <input
            id="wiki-search"
            className={styles.searchInput}
            type="search"
            value={query}
            onChange={(event) => setWikiSearchQuery(event.target.value)}
            placeholder="Ex.: Dashboard, Supabase, Linux, DevOps"
          />
        </div>

        <section className={styles.resultsPanel} aria-label="Resultados rapidos">
          <div className={styles.panelHeader}>
            <span>Paginas essenciais</span>
            <small>{results.length} resultado(s)</small>
          </div>
          <div className={styles.resultList}>
            {results.map((page) => (
              <Link className={styles.resultItem} to={page.path} key={page.path}>
                <span>
                  <HighlightedText text={page.path} query={query} />
                </span>
                <strong>
                  <HighlightedText text={page.title} query={query} />
                </strong>
                <p>
                  <HighlightedText text={page.description} query={query} />
                </p>
                <em>
                  <HighlightedText text={page.area} query={query} />
                </em>
              </Link>
            ))}
            {results.length === 0 && (
              <div className={styles.emptyState}>
                Nenhum conteudo encontrado para essa busca. Tente outro termo.
              </div>
            )}
          </div>
        </section>

        <div className={styles.heroStats} aria-label="Resumo da wiki">
          <div>
            <strong>4</strong>
            <span>areas principais</span>
          </div>
          <div>
            <strong>5</strong>
            <span>projetos documentados</span>
          </div>
          <div>
            <strong>Wiki</strong>
            <span>para consulta diaria</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Mec's Wiki"
      description="Base de conhecimento pessoal sobre projetos, infraestrutura, gestao e Linux.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
