import { ref } from 'vue'
import type { Member } from '../types/member'

const STORAGE_KEY = 'team-todo.actorId'

function load(): number | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw === null) return null
  const id = Number(raw)
  return Number.isInteger(id) ? id : null
}

const actorId = ref<number | null>(load())

/** 「自分は誰か」の選択状態。localStorage に保持し、画面間で共有する */
export function useActor() {
  function setActor(id: number | null): void {
    actorId.value = id
    if (id === null) localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, String(id))
  }

  /** 選択中のメンバーが一覧に存在しない（削除済み）場合は未選択に戻す */
  function syncWithMembers(members: Member[]): void {
    if (actorId.value !== null && !members.some((m) => m.id === actorId.value)) setActor(null)
  }

  return { actorId, setActor, syncWithMembers }
}
