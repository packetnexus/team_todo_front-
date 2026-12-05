import { reactive } from 'vue'

type ToastColor = 'error' | 'success'

const state = reactive({ visible: false, message: '', color: 'error' as ToastColor })

export function useToast() {
  function show(message: string, color: ToastColor = 'error'): void {
    state.message = message
    state.color = color
    state.visible = true
  }

  return { state, show }
}
