import { Link } from "react-router";
function Topbar() {
  return (
    // Top bar
    <div className="border-bottom py-2 small">
      <div className="container d-flex flex-wrap gap-3 align-items-center justify-content-between text-secondary">
        <div className="d-flex flex-wrap gap-3">
          <span>
            <i className="bi bi-geo-alt"></i>
            العنوان: القاهرة - مدينة نصر
          </span>
          <span>
            <i className="bi bi-telephone"></i>
            الهاتف: 01000000000
          </span>
        </div>
        <Link className="text-decoration-none" to="contact">
          <i className="bi bi-chat-dots"></i>
          تواصل معنا
        </Link>
      </div>
    </div>
  );
}

export default Topbar;
