import { CircleAlert, SearchX, FolderOpen } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '#components/ui/alert'
import { Button } from '#components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '#components/ui/empty'
import { Skeleton } from '#components/ui/skeleton'

type ListFeedbackProps =
  | { state: 'loading'; title: string }
  | { state: 'error' | 'empty' | 'no-results'; title: string; description: string; actionLabel: string; onAction: () => void }

export function ListFeedback(props: ListFeedbackProps) {
  if (props.state === 'loading') {
    return (
      <div className="flex flex-col gap-3 p-4" role="status" aria-busy="true">
        <span className="sr-only">{props.title}</span>
        {[0, 1, 2].map((row) => <Skeleton className="h-12 w-full" key={row} />)}
      </div>
    )
  }
  if (props.state === 'error') {
    return (
      <Alert variant="destructive">
        <CircleAlert aria-hidden="true" />
        <AlertTitle>{props.title}</AlertTitle>
        <AlertDescription>
          <p>{props.description}</p>
          <Button variant="outline" size="sm" onClick={props.onAction}>{props.actionLabel}</Button>
        </AlertDescription>
      </Alert>
    )
  }
  const filtered = props.state === 'no-results'

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">{filtered ? <SearchX aria-hidden="true" /> : <FolderOpen aria-hidden="true" />}</EmptyMedia>
        <EmptyTitle>{props.title}</EmptyTitle>
        <EmptyDescription>{props.description}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={props.onAction}>{props.actionLabel}</Button>
      </EmptyContent>
    </Empty>
  )
}
