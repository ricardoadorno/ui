import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Layers3, Moon, PanelsTopLeft, Sun } from 'lucide-react'
import { BrandMark, CircuitArtwork } from '#components/brand/brand-mark'
import { ComponentShowcase } from '#components/catalog/component-showcase'
import { Foundations } from '#components/catalog/foundations'
import { catalogRoot } from './components/catalog/pages/catalog-registry'
import { ListFeedback } from '#components/patterns/list-feedback'
import { PageHeader } from '#components/patterns/page-header'
import { Button, buttonVariants } from '#components/ui/button'
import { ProjectWorkspace } from '#features/projects/project-workspace'
import { applyTheme } from '#lib/theme'
import type { Theme } from '#lib/theme'

const CatalogPage = lazy(() => import('#components/catalog/pages/catalog-page'))

const sections = [
  { id: 'fundamentos', name: 'Fundamentos', description: 'Tokens de cor, tipografia e geometria.', icon: Layers3, tone: 'indigo' },
  { id: 'componentes', name: 'Componentes', description: 'Controles, variantes e estados de interação.', icon: Box, tone: 'jade' },
  { id: 'playground', name: 'Playground', description: 'Busca, filtros e formulários em uma tela real.', icon: PanelsTopLeft, tone: 'orange' },
] as const

function initialTheme(): Theme {
  return localStorage.getItem('human-infrastructure-theme') === 'dark' ? 'dark' : 'light'
}

export function App() {
  const [theme, setTheme] = useState(initialTheme)
  const [section, setSection] = useState(() => window.location.hash.slice(1))
  const path = window.location.pathname
  const isCatalog = path === catalogRoot || path.startsWith(catalogRoot + '/')

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem('human-infrastructure-theme', theme)
  }, [theme])

  useEffect(() => {
    function syncHash() {
      setSection(window.location.hash.slice(1))
    }
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  return (
    <div id="inicio">
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <header className="site-header">
        <div className="site-shell header-content">
          <a className="site-brand" href={isCatalog ? '/' : '#inicio'}>
            <BrandMark />
            <span>Human<span className="brand-break">Infrastructure</span></span>
          </a>
          <nav className="site-navigation" aria-label="Principal">
            {sections.map(({ id, name }) => (
              <a key={id} href={id === 'componentes' ? catalogRoot : `${isCatalog ? '/' : ''}#${id}`}
                aria-current={(isCatalog && id === 'componentes') ? 'page' : (!isCatalog && section === id && id !== 'componentes') ? 'location' : undefined}>{name}</a>
            ))}
          </nav>
          <Button variant="outline" size="icon" aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </Button>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1} className="site-shell">
        {isCatalog ? (
          <Suspense fallback={<ListFeedback state="loading" title="Carregando catálogo" />}><CatalogPage path={path} /></Suspense>
        ) : <HomeContent />}
      </main>

      <footer className="site-footer">
        <div className="site-shell footer-content">
          <a className="site-brand" href={isCatalog ? '/' : '#inicio'}><BrandMark /><span>Human Infrastructure</span></a>
          <a className={buttonVariants({ variant: 'ghost' })} href={isCatalog ? '/' : '#inicio'}>Voltar ao início <ArrowRight data-icon="inline-end" aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  )
}

function HomeContent() {
  return (
    <>
      <section className="brand-hero" aria-labelledby="hero-title">
        <CircuitArtwork />
        <div className="hero-content">
          <p className="hero-label"><span /> Design system</p>
          <h1 id="hero-title" className="type-display">Human<br />Infrastructure</h1>
          <p className="hero-description">Uma base visual e interativa para construir produtos digitais com precisão e calor humano.</p>
          <a className={buttonVariants({ variant: 'discovery', size: 'lg' })} href="#fundamentos">
            Explorar fundamentos <ArrowDown data-icon="inline-end" aria-hidden="true" />
          </a>
        </div>
      </section>

      <nav className="section-links" aria-label="Explorar o design system">
        {sections.map(({ id, name, description, icon: Icon, tone }) => (
          <a className="section-link" key={id} href={id === 'componentes' ? catalogRoot : `#${id}`}>
            <div className="section-link-top">
              <span className={`section-icon section-icon-${tone}`}><Icon aria-hidden="true" /></span>
              <ArrowUpRight className="section-link-arrow" aria-hidden="true" />
            </div>
            <h2>{name}</h2>
            <p>{description}</p>
          </a>
        ))}
      </nav>

      <div className="catalog-section" id="playground">
        <div className="catalog-kicker"><span /> Playground</div>
        <ProjectWorkspace />
      </div>

      <section className="catalog-section" id="fundamentos" aria-labelledby="foundations-title">
        <PageHeader id="foundations-title" title="Fundamentos" description="As decisões de cor, tipografia e forma que sustentam a interface." />
        <Foundations />
      </section>

      <section className="catalog-section" id="componentes" aria-labelledby="components-title">
        <PageHeader id="components-title" title="Componentes" description="Uma amostra dos controles e estados disponíveis no sistema."
          actions={<a href={catalogRoot} className={buttonVariants({ variant: 'outline' })}>Abrir catálogo completo <ArrowRight data-icon="inline-end" aria-hidden="true" /></a>} />
        <ComponentShowcase />
      </section>
    </>
  )
}
