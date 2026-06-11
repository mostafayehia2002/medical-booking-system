import Avatar from "./Avatar";
function DoctorCard({
  id,
  image,
  name,
  specialty,
  department,
  days,
  startTime,
  price,
}) {
  return (
    <div className="col-md-6 col-lg-4 doctor-card" data-dept="internal">
      <div className="card h-100 rounded-4">
        <div className="card-body">
          <div className="d-flex gap-3 align-items-center mb-2">
            <Avatar name={name} image={image} />
            <div>
              <h5 className="fw-bold mb-0">د. {name}</h5>
              <div className="text-secondary small">{specialty}</div>
            </div>
          </div>
          <div className="text-secondary small">
            <div>
              <strong>القسم:</strong>
              {department}
            </div>
            <div>
              <strong>الأيام:</strong>
              {days}
            </div>
            <div>
              <strong>بداية العيادة:</strong>
              {startTime}
            </div>
            <div>
              <strong>السعر:</strong>
              {price}
            </div>
          </div>
        </div>
        <div className="card-footer bg-transparent border-0 pt-0">
          <button
            className="btn btn-primary w-100"
            type="button"
            data-book-doctor
            data-doc={id}
            data-dept="internal"
          >
            احجز مع الطبيب
          </button>
        </div>
      </div>
    </div>
  );
}

export default DoctorCard;
