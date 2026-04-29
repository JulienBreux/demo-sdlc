import { writable } from 'svelte/store'

export type TimerStatus = 'idle' | 'running' | 'stopped' | 'finished'

export interface TimerState {
  duration: number
  remainingTime: number
  status: TimerStatus
}

function createTimer() {
  const initialState: TimerState = {
    duration: 0,
    remainingTime: 0,
    status: 'idle',
  }

  const { subscribe, set, update } = writable<TimerState>(initialState)

  let intervalId: any = null

  function clearTimerInterval() {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  return {
    subscribe,
    setTime: (seconds: number) => {
      update(state => ({
        ...state,
        duration: seconds,
        remainingTime: seconds,
        status: 'idle'
      }))
    },
    start: () => {
      update(state => {
        if (state.remainingTime <= 0) return state
        
        clearTimerInterval()
        intervalId = setInterval(() => {
          update(s => {
            if (s.remainingTime <= 1) {
              clearTimerInterval()
              return { ...s, remainingTime: 0, status: 'finished' }
            }
            return { ...s, remainingTime: s.remainingTime - 1 }
          })
        }, 1000)

        return { ...state, status: 'running' }
      })
    },
    stop: () => {
      clearTimerInterval()
      update(state => ({ ...state, status: 'stopped' }))
    },
    reset: () => {
      clearTimerInterval()
      set(initialState)
    }
  }
}

export const timer = createTimer()
