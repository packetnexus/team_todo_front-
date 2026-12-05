const pad = (n: number): string => String(n).padStart(2, '0')

/** yyyy-MM-dd'T'HH:mm:ss を yyyy/MM/dd HH:mm に変換する */
export function formatDateTime(value: string): string {
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** 日本時間（Asia/Tokyo）の今日の日付を yyyy-MM-dd で返す */
export function todayInTokyo(): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date())
}

/** Date を yyyy-MM-dd'T'HH:mm:ss に変換する（ローカル時刻） */
export function toApiDateTime(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

/** yyyy-MM-dd を Date（ローカル0時）に変換する。不正な場合は null */
export function parseApiDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!m) return null
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
}

/** Date を yyyy-MM-dd に変換する（ローカル日付） */
export function toApiDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
