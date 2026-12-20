/**
 * Единая точка доступа к данным.
 *
 * Сейчас данные лежат статикой в public/data/*.json. Когда появится настоящий
 * бэкенд, достаточно задать VITE_API_URL — компоненты и хуки менять не придётся.
 */
const API_URL = (import.meta.env.VITE_API_URL ?? `${import.meta.env.BASE_URL}data`).replace(
  /\/$/,
  '',
)

/** Искусственная задержка для mock-данных, чтобы были видны состояния загрузки. */
const MOCK_DELAY_MS = import.meta.env.VITE_API_URL ? 0 : 350

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${API_URL}/${path.replace(/^\//, '')}`
  const [response] = await Promise.all([
    fetch(url, { headers: { Accept: 'application/json' }, ...init }),
    sleep(MOCK_DELAY_MS),
  ])

  if (!response.ok) {
    throw new ApiError(response.status, `Запрос ${url} завершился с кодом ${response.status}`)
  }

  return (await response.json()) as T
}
