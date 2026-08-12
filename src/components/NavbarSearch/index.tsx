import type {KeyboardEvent} from 'react';
import {useEffect, useRef, useState} from 'react';
import {useHistory, useLocation} from '@docusaurus/router';
import Link from '@docusaurus/Link';
import clsx from 'clsx';

import {
  setWikiSearchQuery,
  useWikiSearchResults,
} from '@site/src/search/wikiSearch';

type Props = {
  mobile?: boolean;
};

export default function NavbarSearch({mobile = false}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const {query, results} = useWikiSearchResults();
  const history = useHistory();
  const location = useLocation();
  const inputId = mobile ? 'navbar-wiki-search-mobile' : 'navbar-wiki-search';
  const normalizedQuery = query.trim();
  const visibleResults = results.slice(0, 5);
  const shouldShowResults = isFocused && normalizedQuery.length > 0;
  const allResultsPath = `/?q=${encodeURIComponent(normalizedQuery)}`;

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === '/') {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setIsFocused(false);
      inputRef.current?.blur();
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      history.push(visibleResults[0]?.path ?? allResultsPath);
    }
  }

  function clearSearch() {
    setWikiSearchQuery('');
    inputRef.current?.focus();
  }

  function handleBlur() {
    window.setTimeout(() => setIsFocused(false), 120);
  }

  function handleResultClick() {
    setIsFocused(false);
  }

  function handleSeeAllClick() {
    setIsFocused(false);

    if (location.pathname === '/') {
      history.push(allResultsPath);
    }
  }

  return (
    <div
      className={clsx(
        'navbarSearch',
        mobile && 'navbarSearch--mobile',
      )}>
      <label className="navbarSearch__label" htmlFor={inputId}>
        Pesquisa
      </label>
      <span className="navbarSearch__icon" aria-hidden="true" />
      <input
        ref={inputRef}
        id={inputId}
        className="navbarSearch__input"
        type="search"
        value={query}
        onChange={(event) => setWikiSearchQuery(event.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        placeholder="Pesquisar"
      />
      {normalizedQuery && (
        <button
          className="navbarSearch__clear"
          type="button"
          aria-label="Limpar pesquisa"
          onMouseDown={(event) => event.preventDefault()}
          onClick={clearSearch}
        />
      )}
      <span className="navbarSearch__shortcut" aria-hidden="true">
        Ctrl /
      </span>
      {shouldShowResults && (
        <div className="navbarSearch__results" role="listbox">
          {visibleResults.map((page, index) => (
            <Link
              className={clsx(
                'navbarSearch__result',
                index === 0 && 'navbarSearch__result--active',
              )}
              key={page.path}
              to={page.path}
              onMouseDown={(event) => event.preventDefault()}
              onClick={handleResultClick}>
              <strong>{page.title}</strong>
              <span>{page.path}</span>
            </Link>
          ))}

          {visibleResults.length === 0 && (
            <div className="navbarSearch__empty">Nenhum resultado encontrado.</div>
          )}

          <Link
            className="navbarSearch__seeAll"
            to={allResultsPath}
            onMouseDown={(event) => event.preventDefault()}
            onClick={handleSeeAllClick}>
            Ver todos os resultados
          </Link>
        </div>
      )}
    </div>
  );
}
