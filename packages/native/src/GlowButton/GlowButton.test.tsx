import { themes } from '@rajatweb/tokens/native'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { AccessibilityInfo } from 'react-native'
import { ArgentProvider } from '../ArgentProvider'
import { GlowButton, type GlowButtonProps } from './GlowButton'

const show = (props: Partial<GlowButtonProps> = {}) =>
  render(
    <ArgentProvider theme="light" fontFamily="DM Sans">
      <GlowButton {...props}>Start</GlowButton>
    </ArgentProvider>,
  )
const button = () => screen.getByRole('button', { name: 'Start' })

beforeEach(() => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true)
})

afterEach(() => jest.restoreAllMocks())

describe('GlowButton', () => {
  it('calls onPress', async () => {
    const onPress = jest.fn()
    await show({ onPress })
    await fireEvent.press(button())
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('uses the provider theme and font', async () => {
    await show()
    expect(screen.getByText('Start')).toHaveStyle({
      color: themes.light.color.accent.on,
      fontFamily: 'DM Sans',
    })
  })

  it('announces loading and ignores presses', async () => {
    const onPress = jest.fn()
    await show({ loading: true, onPress })
    expect(button()).toBeBusy()
    expect(button()).toBeDisabled()
    await fireEvent.press(button())
    expect(onPress).not.toHaveBeenCalled()
  })

  it('ignores presses when disabled', async () => {
    const onPress = jest.fn()
    await show({ disabled: true, onPress })
    expect(button()).toBeDisabled()
    await fireEvent.press(button())
    expect(onPress).not.toHaveBeenCalled()
  })

  it('keeps accessibility state passed by the app', async () => {
    await show({ accessibilityState: { selected: true } })
    expect(button()).toBeSelected()
  })
})
