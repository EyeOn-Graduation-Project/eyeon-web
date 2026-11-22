import SearchIcon from '../../assets/icons/search.svg?react'

type SearchFieldProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

function SearchField({ value, onChange, placeholder, className = '' }: SearchFieldProps) {
  return (
    <label
      className={`flex items-center gap-2.5 rounded-[8px] border border-border-soft bg-white px-3 py-2 ${className}`}
    >
      <SearchIcon className="size-[18px] shrink-0 text-gray" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[14px] font-medium text-gray-dark outline-none placeholder:text-gray-light"
      />
    </label>
  )
}

export default SearchField