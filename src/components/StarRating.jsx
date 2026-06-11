export default function StarRating({ value, onChange, readonly = false }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`star ${star <= value ? 'star-filled' : 'star-empty'} ${readonly ? '' : 'star-clickable'}`}
          onClick={() => !readonly && onChange && onChange(star)}
        >
          {star <= value ? '★' : '☆'}
        </span>
      ))}
    </div>
  )
}
