import preview from '../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { ProjectWorkspace } from './project-workspace'

const meta = preview.meta({ component: ProjectWorkspace, tags: ['ai-generated'] })
export default meta

export const Projetos = meta.story({})
export const PrimeiroAcesso = meta.story({ args: { initial: [] } })
export const Criacao = meta.story({
  name: 'Criação com validação',
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Novo projeto' }))
    const body = within(canvasElement.ownerDocument.body)
    const dialog = within(await body.findByRole('dialog', { name: 'Novo projeto' }))
    const name = dialog.getByRole('textbox', { name: 'Nome do projeto' })
    const submit = dialog.getByRole('button', { name: 'Criar projeto' })
    await userEvent.click(submit)
    await expect(name).toHaveAttribute('aria-invalid', 'true')
    await userEvent.type(name, 'Mapa de dependências')
    await userEvent.click(submit)
    await expect(await canvas.findByText('Mapa de dependências', { exact: true })).toBeVisible()
  },
})
