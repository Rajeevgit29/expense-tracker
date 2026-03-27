import { MdSearch } from 'react-icons/md'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-box">
      <MdSearch />
      <input
        className="form-control"
        placeholder="Search by title or notes…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
