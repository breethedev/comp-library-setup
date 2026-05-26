import { renderHook, act } from '@testing-library/react'
import { useMusicPlayer } from './useMusicPlayer'

test('should increment counter', () => {
  const { result } = renderHook(() => useMusicPlayer())

  // act(() => {})

  expect(result)
})