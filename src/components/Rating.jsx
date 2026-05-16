import StarIcon from '../assets/icons/StarIcon';

const Rating = ({ value }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <StarIcon key={s} filled={s <= Math.round(value)} />
    ))}
    <span className="text-xs text-gray-500 ml-1">{value}</span>
  </div>
);

export default Rating;