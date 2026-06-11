function DepartmentCard({ id, name, description }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100 rounded-4">
        <div className="card-body">
          <h5 className="fw-bold">{name}</h5>
          <p className="text-secondary">{description}</p>
          <a
            className="btn btn-outline-primary btn-sm"
            href="#booking"
            data-go-booking
            data-dept="derma"
          >
            احجز في {name}
          </a>
        </div>
      </div>
    </div>
  );
}

export default DepartmentCard;
