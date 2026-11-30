import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { ArgentProvider } from '../metal/ArgentProvider'
import { Plate } from '../Plate/Plate'
import { Salver } from '../Salver/Salver'
import { Hallmark } from './Hallmark'

const meta = { title: 'Metal/Hallmark', component: Hallmark } satisfies Meta<typeof Hallmark>

export default meta
type Story = StoryObj<typeof meta>

export const Silver: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: /silver/ })).toBeVisible()
  },
}

export const Gold: Story = {
  parameters: { metalProvider: false, layout: 'padded' },
  render: () => (
    <ArgentProvider metal="gold" maker="RW">
      <Salver label="Marks">
        <Plate label="Gold plate" size="2x1">
          <Hallmark />
        </Plate>
        <Plate label="Oxidised plate" size="2x1" tone="contrast">
          <Hallmark />
        </Plate>
      </Salver>
    </ArgentProvider>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('img', { name: 'RW, gold, 750' })).toHaveLength(2)
  },
}
