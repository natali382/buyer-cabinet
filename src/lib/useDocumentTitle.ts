import { useEffect } from 'react'

const APP_NAME = 'Кабинет покупателя'

/** Заголовок вкладки: «Мои заказы · Кабинет покупателя». */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME
  }, [title])
}
