import Icon from '../lib/Icon.jsx'
import CardsGrid from '../components/CardsGrid.jsx'
import PageHeading from '../components/PageHeading.jsx'
import { categories } from '../data/seed.js'

export default function ExplorePage({
  requests,
  liked,
  search,
  onSearch,
  category,
  onCategory,
  onCreate,
  onLike,
  onOpen,
}) {
  return (
    <>
      <PageHeading
        kicker="DISCOVER & CONNECT"
        title="Explore requests"
        subtitle="See what people in your communities are looking for."
        onCreate={onCreate}
      />

      <div className="filterbar">
        <div className="searchfield">
          <Icon name="search" size={18} />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search for an item or keyword..."
            aria-label="Search requests"
          />
        </div>
        <div className="filter-caption">
          <Icon name="sliders-horizontal" size={17} /> Filter by category
        </div>
      </div>

      <div className="category-tabs">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={category === c ? 'selected' : ''}
            onClick={() => onCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="results-line">
        <b>{requests.length} requests</b>
        <span>in your community</span>
      </div>

      <CardsGrid requests={requests} liked={liked} onLike={onLike} onOpen={onOpen} />

      {requests.length === 0 ? (
        <div className="empty">
          <Icon name="search" size={34} />
          <h3>No matching requests</h3>
          <p>Try another search or category.</p>
        </div>
      ) : null}
    </>
  )
}
