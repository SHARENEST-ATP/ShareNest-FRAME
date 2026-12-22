import RequestCard from './RequestCard.jsx'

export default function CardsGrid({ requests, liked = [], onLike, onOpen }) {
  return (
    <div className="cards-grid">
      {requests.map((r) => (
        <RequestCard
          key={r.id}
          request={r}
          liked={liked.includes(r.id)}
          onLike={onLike}
          onOpen={onOpen}
        />
      ))}
    </div>
  )
}
