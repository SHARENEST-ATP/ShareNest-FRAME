import Icon from '../../lib/Icon.jsx'

export default function RequestDetailModal({ request, onClose, onOffer, onCancelRequest }) {
  if (!request) return null
  return (
    <>
      <div className="detail-icon">{request.emoji}</div>
      <span className="pill pill-green">{request.status}</span>
      <h2>{request.title}</h2>
      <p className="modal-sub">{request.description}</p>

      <div className="detail-person">
        <span className="avatar" style={{ background: request.color }}>
          {request.avatar}
        </span>
        <div>
          <b>{request.by}</b>
          <small>
            <Icon name="shield-check" size={13} /> Verified community member
          </small>
        </div>
      </div>

      <div className="detail-grid">
        <div>
          <Icon name="calendar-days" size={17} />
          <small>Needed</small>
          <b>{request.date}</b>
        </div>
        <div>
          <Icon name="clock-3" size={17} />
          <small>Duration</small>
          <b>{request.duration}</b>
        </div>
        <div>
          <Icon name="map-pin" size={17} />
          <small>Handover</small>
          <b>{request.location}</b>
        </div>
        <div>
          <Icon name="handshake" size={17} />
          <small>Budget</small>
          <b>{request.fee}</b>
        </div>
      </div>

      <div className="detail-group">
        <Icon name="users" size={17} />
        {request.group}
        <span>
          {request.offers} offer{request.offers !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="info-note compact">
        <Icon name="info" size={17} />
        <p>
          This is a prototype. Sending an offer updates local demo data; no real person is
          contacted.
        </p>
      </div>

      <div className="modal-actions">
        <button type="button" className="outline-btn" onClick={onClose}>
          Close
        </button>
        {request.by !== 'You' ? (
          <button type="button" className="btn btn-primary" onClick={onOffer}>
            <Icon name="handshake" size={17} /> I can lend this
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={onCancelRequest}>
            Cancel request
          </button>
        )}
      </div>
    </>
  )
}
