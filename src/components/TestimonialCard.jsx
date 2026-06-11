import Avatar from "./Avatar";
function TestimonialCard({ review, name, stars = 5 }) {
  return (
    <div className="col-md-6 col-lg-4">
      <article className="card rounded-4 h-100 testimonial-card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="d-flex align-items-center gap-3 mb-3">
            <Avatar name={name} />
            <div>
              <h6 className="mb-1 fw-bold">{name}</h6>
              <div className="d-flex align-items-center gap-1 text-warning small">
                {Array.from({ length: stars }).map((_, index) => (
                  <i key={index} className="bi bi-star-fill"></i>
                ))}
              </div>
            </div>
          </div>

          <p className="mb-0 text-secondary lh-lg">{review}</p>
        </div>
      </article>
    </div>
  );
}

export default TestimonialCard;
