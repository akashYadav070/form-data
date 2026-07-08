import { Link } from "react-router-dom";

function EmptyState({
  title = "No data found",
  description = "There is nothing to show right now.",
  buttonText,
  buttonLink,
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon">📄</div>
      <h2>{title}</h2>
      <p>{description}</p>

      {buttonText && buttonLink && (
        <Link to={buttonLink} className="primary-btn">
          {buttonText}
        </Link>
      )}
    </div>
  );
}

export default EmptyState;