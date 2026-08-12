import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  href: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Projetos desenvolvidos',
    href: '/docs/projetos',
    description: (
      <>
        Registro dos sistemas, automacoes, estudos e entregas que voce for
        construindo ao longo do tempo.
      </>
    ),
  },
  {
    title: 'Infraestrutura e DevOps',
    href: '/docs/infraestrutura-devops',
    description: (
      <>
        Guias, padroes, comandos e decisoes sobre servidores, pipelines,
        observabilidade, cloud e automacao.
      </>
    ),
  },
  {
    title: 'Gestao de projetos & pessoas',
    href: '/docs/gestao-projetos-pessoas',
    description: (
      <>
        Materiais sobre planejamento, lideranca, rituais, comunicacao,
        acompanhamento e aprendizados com times.
      </>
    ),
  },
  {
    title: 'Ensinamentos sobre Linux',
    href: '/docs/linux',
    description: (
      <>
        Anotacoes praticas sobre terminal, shell, permissoes, processos,
        rede, servicos e administracao do sistema.
      </>
    ),
  },
];

function Feature({title, href, description}: FeatureItem) {
  return (
    <div className={clsx('col col--3', styles.featureColumn)}>
      <Link className={styles.featureCard} to={href}>
        <span className={styles.featureKicker}>Area</span>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </Link>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <>
      <section className={styles.features}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span>Navegar por area</span>
            <p>Entradas organizadas por assunto para consulta rapida.</p>
          </div>
          <div className="row">
            {FeatureList.map((props, idx) => (
              <Feature key={idx} {...props} />
            ))}
          </div>
        </div>
      </section>
      <section className={styles.portfolioSection}>
        <div className="container">
          <Link
            className={styles.portfolioCallout}
            to="https://mecs-projects.vercel.app/">
            <span className={styles.featureKicker}>Portfolio</span>
            <Heading as="h2">Projetos publicados e experimentos em producao</Heading>
            <p>
              Acesse uma vitrine com projetos, interfaces e solucoes
              desenvolvidas fora da documentacao da wiki.
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
