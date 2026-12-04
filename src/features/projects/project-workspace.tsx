import { useId, useRef, useState } from 'react'
import { Check, CircleDashed, FolderOpen, Plus, Timer } from 'lucide-react'
import { Badge } from '#components/ui/badge'
import { Button } from '#components/ui/button'
import { Card, CardContent } from '#components/ui/card'
import { Separator } from '#components/ui/separator'
import { ListFeedback } from '#components/patterns/list-feedback'
import { PageHeader } from '#components/patterns/page-header'
import { SearchToolbar } from '#components/patterns/search-toolbar'
import { normalizeSearch } from '#lib/search'
import { NewProjectDialog } from './new-project-dialog'

const statuses = {
  planned: { label: 'Planejado', variant: 'secondary', icon: CircleDashed },
  active: { label: 'Em andamento', variant: 'info', icon: Timer },
  done: { label: 'Concluído', variant: 'success', icon: Check },
} as const

type Status = keyof typeof statuses

interface Project {
  id: number
  name: string
  description: string
  status: Status
}

const filters = [
  { value: 'all', label: 'Todos os status' },
  ...Object.entries(statuses).map(([value, item]) => ({ value, label: item.label })),
]

const initialProjects: Project[] = [
  { id: 1, name: 'Atlas de interfaces', description: 'Referências e padrões para os próximos produtos.', status: 'active' },
  { id: 2, name: 'Estúdio de protótipos', description: 'Experimentos de fluxo e composição de interface.', status: 'planned' },
  { id: 3, name: 'Inventário de identidade e comunicação visual', description: 'Materiais, princípios e aplicações da marca.', status: 'done' },
]

export function ProjectWorkspace({ initial = initialProjects }: { initial?: Project[] }) {
  const heading = useId()
  const nextId = useRef(Math.max(0, ...initial.map(({ id }) => id)) + 1)
  const newProjectButton = useRef<HTMLButtonElement>(null)
  const [projects, setProjects] = useState(initial)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [notice, setNotice] = useState('')
  const searchTerm = normalizeSearch(query)
  const results = projects.filter((project) =>
    (filter === 'all' || project.status === filter) &&
    normalizeSearch(`${project.name} ${project.description}`).includes(searchTerm),
  )

  function clearFilters() {
    setQuery('')
    setFilter('all')
  }

  function createProject(draft: Pick<Project, 'name' | 'description'>) {
    const project: Project = { ...draft, id: nextId.current++, status: 'planned' }
    setProjects((current) => [project, ...current])
    clearFilters()
    setNotice(`Projeto “${project.name}” criado.`)
  }

  return (
    <section aria-labelledby={heading} className="flex flex-col gap-5">
      <PageHeader id={heading} title="Projetos" description="Organize e acompanhe o trabalho do seu espaço."
        actions={
          <NewProjectDialog onCreate={createProject} trigger={<Button ref={newProjectButton}><Plus aria-hidden="true" data-icon="inline-start" /> Novo projeto</Button>} />
        } />
      <Card>
        <CardContent className="flex flex-col gap-4">
          <SearchToolbar searchLabel="Buscar projetos" filterLabel="Status do projeto" query={query} onQueryChange={setQuery}
            filter={filter} onFilterChange={setFilter} options={filters} onClear={clearFilters} />
          <Separator />
          {results.length > 0 ? (
            <ul aria-label="Projetos" className="project-list">
              {results.map((project) => {
                const { icon: StatusIcon, label, variant } = statuses[project.status]
                return (
                  <li key={project.id} className="project-row">
                    <span className="project-row-icon" aria-hidden="true"><FolderOpen /></span>
                    <div className="project-row-text">
                      <p className="font-semibold">{project.name}</p>
                      {project.description && <p className="text-sm text-muted-foreground">{project.description}</p>}
                    </div>
                    <Badge variant={variant}><StatusIcon aria-hidden="true" data-icon="inline-start" />{label}</Badge>
                  </li>
                )
              })}
            </ul>
          ) : projects.length > 0 ? (
            <ListFeedback state="no-results" title="Nenhum resultado" description="Ajuste a busca ou limpe os filtros."
              actionLabel="Limpar filtros" onAction={clearFilters} />
          ) : (
            <ListFeedback state="empty" title="Nenhum projeto cadastrado" description="Crie um projeto para começar a organizar seu trabalho."
              actionLabel="Criar primeiro projeto" onAction={() => {
              newProjectButton.current?.focus()
              newProjectButton.current?.click()
            }} />
          )}
          <p className="text-sm text-muted-foreground" role="status">
            {results.length} {results.length === 1 ? 'projeto encontrado' : 'projetos encontrados'}
          </p>
        </CardContent>
      </Card>
      <p role="status" className="sr-only">{notice}</p>
    </section>
  )
}

