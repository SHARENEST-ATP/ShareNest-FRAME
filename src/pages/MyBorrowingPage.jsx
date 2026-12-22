import Icon from '../lib/Icon.jsx'
import CardsGrid from '../components/CardsGrid.jsx'
import PageHeading from '../components/PageHeading.jsx'

export default function MyBorrowingPage({ requests, loans, onCreate, onReturn, onOpen }) {
  const mine = requests.filter((r) => r.by === 'You')

  return (
    <>
      <PageHeading
        kicker="YOUR ACTIVITY"
        title="My borrowing"
        subtitle="Keep track of what you've borrowed and what you've requested."
        onCreate={onCreate}
      />

      <div className="section-head">
        <div>
          <h3>Active &amp; past borrowing</h3>
          <p>Manage handovers and returns.</p>
        </div>
      </div>

      <div className="loan-list">
        {loans.map((l) => (
          <div className="loan" key={l.id}>
            <div className="loan-emoji">{l.emoji}</div>
            <div className="loan-info">
              <b>{l.title}</b>
              <span>
                From {l.person} · {l.detail}
              </span>
            </div>
            <div className="loan-right">
              <span className={`pill ${l.status === 'Returned' ? 'pill-green' : 'pill-yellow'}`}>
                {l.status}
              </span>
              <small>
                {l.status === 'Returned' ? 'Returned' : 'Due'}: {l.due}
              </small>
            </div>
            {l.status === 'Borrowed' ? (
              <button type="button" className="outline-btn" onClick={() => onReturn(l.id)}>
                Mark returned
              </button>
            ) : null}
          </div>
        ))}
      </div>

      <div className="section-head">
        <div>
          <h3>Requests you've posted</h3>
          <p>Your items and their current status.</p>
        </div>
      </div>

      <CardsGrid requests={mine} onOpen={onOpen} />

      {mine.length === 0 ? (
        <div className="empty">
          <Icon name="package-check" size={34} />
          <h3>No requests yet</h3>
          <p>Start by posting something you'd like to borrow.</p>
          <button type="button" className="btn btn-primary" onClick={onCreate}>
            <Icon name="plus" size={16} /> Create request
          </button>
        </div>
      ) : null}
    </>
  )
}
