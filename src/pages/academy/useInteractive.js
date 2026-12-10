import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}
export default function useInteractive() {
  return useSyncExternalStore(subscribe, () => true, () => false)
}
