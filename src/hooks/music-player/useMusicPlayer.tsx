import { useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

type UseMusicPlayerReturn = {
  value: string
  setValue: Dispatch<SetStateAction<string>>
}

export function useMusicPlayer (defaultValue = ''): UseMusicPlayerReturn {

  const [value, setValue] = useState(defaultValue)

  return { value, setValue }
}