import Icon from '../lib/Icon.jsx'

export default function PageHeading({ kicker, title, subtitle, onCreate }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{kicker}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {onCreate ? (
        <button type="button" className="btn btn-primary" onClick={onCreate}>
          <Icon name="plus" size={17} /> Post a request
        </button>
      ) : null}
    </div>
  )
}
