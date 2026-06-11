import { Link } from "react-router";
function Navbar() {
  return (
    // Navbar
    <nav className="navbar navbar-expand-lg bg-body sticky-top border-bottom">
      <div className="container">
        <Link
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
          to="/"
        >
          <span className="brand-badge">CL</span>
          المستوصف الطبي
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div id="mainNav" className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-2">
            <li className="nav-item">
              <Link className="nav-link" to="departments">
                الأقسام
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="doctors">
                الأطباء
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="booking">
                الحجز
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="contact">
                تواصل
              </Link>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-2">
            {/*  Theme Toggle  */}
            <button
              id="themeToggle"
              className="btn btn-outline-secondary btn-sm"
              type="button"
              aria-label="تبديل الوضع"
            >
              <i id="themeIcon" className="bi bi-moon-stars"></i>
              <span className="d-none d-sm-inline">الوضع</span>
            </button>
            {/*  Auth area  */}
            <div id="authGuestArea" className="d-flex align-items-center gap-2">
              <button
                className="btn btn-primary btn-sm"
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#authModal"
              >
                تسجيل الدخول
              </button>
            </div>
            <div id="authUserArea" className="d-none align-items-center gap-2">
              <span className="badge text-bg-success" id="userBadge">
                مستخدم
              </span>
              <button
                className="btn btn-outline-danger btn-sm"
                id="logoutBtn"
                type="button"
              >
                خروج
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
