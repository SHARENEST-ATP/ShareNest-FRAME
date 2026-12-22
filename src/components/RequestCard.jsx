import Icon from '../lib/Icon.jsx'

export default function RequestCard({ request, liked, onLike, onOpen }) {
  return (
    <article className="request-card">
      <div className="card-top">
        <div className="item-emoji">{request.emoji}</div>
        <button
          type="button"
          className={`heart ${liked ? 'liked' : ''}`}
          aria-label="Save request"
          aria-pressed={liked}
          onClick={onLike ? () => onLike(request.id) : undefined}
          disabled={!onLike}
        >
          <Icon name="heart" size={18} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="card-category">{request.category}</div>
      <h4>{request.title}</h4>
      <p className="card-description">{request.description}</p>

      <div className="card-tags">
        <span>
          <Icon name="calendar-days" size={13} />
          {request.date}
        </span>
        <span>
          <Icon name="clock-3" size={13} />
          {request.duration}
        </span>
      </div>

      <div className="card-footer">
        <div className="card-person">
          <span className="avatar" style={{ background: request.color }}>
            {request.avatar}
          </span>
          <div>
            <b>{request.by}</b>
            <small>{request.created}</small>
          </div>
        </div>
        <button
          type="button"
          className="card-arrow"
          aria-label={`View ${request.title}`}
          onClick={() => onOpen(request)}
        >
          <Icon name="arrow-up-right" size={20} />
        </button>
      </div>
    </article>
  )
}
