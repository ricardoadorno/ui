import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Colors, Geometry, Iconography, Interaction, Spacing, Typography } from './foundations'

const meta = preview.meta({ tags: ['ai-generated'] })
export default meta

function luminance(rgb: string) {
  const channels = rgb.match(/\d+/g)?.slice(0, 3).map((part) => {
    const channel = Number(part) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  if (!channels || channels.length !== 3) throw new Error(`Cor sRGB inválida: ${rgb}`)
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}

function verifyPairs(container: HTMLElement) {
  const pairs = container.querySelectorAll<HTMLElement>('[data-color-pair]')
  expect(pairs.length).toBe(13)
  for (const pair of pairs) {
    const { backgroundColor, color } = getComputedStyle(pair)
    const [light, dark] = [luminance(backgroundColor), luminance(color)].sort((a, b) => b - a)
    expect((light + 0.05) / (dark + 0.05), pair.dataset.colorPair).toBeGreaterThanOrEqual(4.5)
  }
}

export const Cor = meta.story({ render: () => <Colors />, play: ({ canvasElement }) => verifyPairs(canvasElement) })
export const Tipografia = meta.story({ render: () => <Typography /> })
export const Espacamento = meta.story({ name: 'Espaçamento', render: () => <Spacing /> })
export const Geometria = meta.story({ render: () => <Geometry /> })
export const Iconografia = meta.story({ render: () => <Iconography /> })
export const Interacao = meta.story({ name: 'Interação', render: () => <Interaction /> })
