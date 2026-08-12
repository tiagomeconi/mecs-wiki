import {useEffect, useMemo, useSyncExternalStore} from 'react';

export type WikiPage = {
  path: string;
  title: string;
  area: string;
  description: string;
  keywords: string[];
};

export const quickPages: WikiPage[] = [
  {
    path: '/docs/projetos',
    title: 'Projetos desenvolvidos',
    area: 'Projetos',
    description: 'Registro de projetos, entregas e estudos desenvolvidos.',
    keywords: ['portfolio', 'projetos', 'entregas', 'estudos'],
  },
  {
    path: '/docs/projetos/dashboard-financeiro',
    title: 'Controle Financeiro',
    area: 'Projetos desenvolvidos',
    description: 'Controle financeiro com contas, cartoes, orcamentos, alertas e calendario.',
    keywords: ['financas', 'controle', 'dashboard', 'orcamento', 'contas', 'cartoes', 'desafio'],
  },
  {
    path: '/docs/projetos/blazerate',
    title: 'BlazeRate',
    area: 'Projetos desenvolvidos',
    description: 'Catalogo audiovisual com favoritos, avaliacoes, comentarios e Supabase.',
    keywords: ['filmes', 'series', 'tmdb', 'catalogo', 'supabase'],
  },
  {
    path: '/docs/projetos/icarus-type',
    title: 'Icarus Type',
    area: 'Projetos desenvolvidos',
    description: 'Typing game gamificado para praticar ingles com letras de musica.',
    keywords: ['typing', 'ingles', 'musica', 'spotify', 'jogo'],
  },
  {
    path: '/docs/projetos/landing-page-minimalist',
    title: 'Landing Page Minimalist',
    area: 'Projetos desenvolvidos',
    description: 'Landing page minimalista multipagina com HTML, CSS, JavaScript, tema e microinteracoes.',
    keywords: ['html', 'css', 'javascript', 'landing', 'minimalista'],
  },
  {
    path: '/docs/projetos/biap-escola-de-tecnologia',
    title: 'BIAP - Escola de Tecnologia',
    area: 'Projetos desenvolvidos',
    description: 'Landing page institucional em React para uma escola de tecnologia.',
    keywords: ['react', 'escola', 'tecnologia', 'landing', 'institucional'],
  },
  {
    path: '/docs/infraestrutura-devops',
    title: 'Infraestrutura e DevOps',
    area: 'Operacao',
    description: 'Runbooks, automacao, deploy, servidores, observabilidade e CI/CD.',
    keywords: ['infra', 'deploy', 'servidores', 'ci', 'cd', 'observabilidade'],
  },
  {
    path: '/docs/gestao-projetos-pessoas',
    title: 'Gestao de projetos & pessoas',
    area: 'Gestao',
    description: 'Rituais, acompanhamento, comunicacao, lideranca e aprendizados com times.',
    keywords: ['gestao', 'pessoas', 'lideranca', 'rituais', 'times'],
  },
  {
    path: '/docs/linux',
    title: 'Ensinamentos sobre Linux',
    area: 'Linux',
    description: 'Terminal, permissoes, processos, rede, logs, systemd e shell.',
    keywords: ['terminal', 'shell', 'permissoes', 'systemd', 'logs'],
  },
];

let searchQuery = '';
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

export function setWikiSearchQuery(nextQuery: string) {
  if (nextQuery === searchQuery) {
    return;
  }

  searchQuery = nextQuery;
  emitChange();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return searchQuery;
}

export function useWikiSearchQuery() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useWikiSearchResults(limitWhenEmpty?: number) {
  const query = useWikiSearchQuery();

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return typeof limitWhenEmpty === 'number'
        ? quickPages.slice(0, limitWhenEmpty)
        : quickPages;
    }

    return quickPages
      .filter((page) =>
        `${page.title} ${page.area} ${page.description} ${page.keywords.join(' ')}`
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .sort((firstPage, secondPage) => {
        const score = (page: WikiPage) => {
          const title = page.title.toLowerCase();
          const path = page.path.toLowerCase();
          const area = page.area.toLowerCase();
          const description = page.description.toLowerCase();

          if (title.startsWith(normalizedQuery)) {
            return 0;
          }

          if (title.includes(normalizedQuery)) {
            return 1;
          }

          if (path.includes(normalizedQuery) || area.includes(normalizedQuery)) {
            return 2;
          }

          if (description.includes(normalizedQuery)) {
            return 3;
          }

          return 4;
        };

        return score(firstPage) - score(secondPage);
      });
  }, [limitWhenEmpty, query]);

  return {query, results};
}

export function useInitialWikiSearchQuery(initialQuery?: string | null) {
  useEffect(() => {
    if (initialQuery) {
      setWikiSearchQuery(initialQuery);
    }
  }, [initialQuery]);
}
