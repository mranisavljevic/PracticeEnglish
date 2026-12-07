import { Link } from 'react-router-dom'
import type { Book } from '../content/catalog'
import { useLocale } from '../i18n/LocaleProvider'

export function BookCard({ book }: { book: Book }) {
  const { t } = useLocale()
  return (
    <Link to={`/b/${book.id}`} className="card">
      {book.cover && <img className="card__cover" src={book.cover} alt="" loading="lazy" />}
      <span className="card__body">
        <span className="badge">{t(`book.type.${book.type}`)}</span>
        <span className="card__title">{book.title}</span>
      </span>
    </Link>
  )
}
