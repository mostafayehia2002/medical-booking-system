import { Link } from "react-router";
function Footer() {
  return (
    <footer className="site-footer border-top">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <Link
              className="navbar-brand fw-bold d-inline-flex align-items-center gap-2 mb-3"
              to="/"
            >
              <span className="brand-badge">CL</span>
              المستوصف الطبي
            </Link>
            <p className="site-footer__text mb-3">
              نخدمكم بخدمات طبية متخصصة وحجز سريع بالدور مع تجربة منظمة وواضحة
              من أول اختيار الطبيب حتى تأكيد الموعد.
            </p>
            <Link
              className="btn btn-success btn-sm d-inline-flex align-items-center gap-2"
              to="https://wa.me/201000000000"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-whatsapp"></i>
              تواصل واتساب
            </Link>
          </div>
          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3">روابط سريعة</h6>
            <ul className="list-unstyled d-grid gap-2 mb-0 site-footer__links">
              <li>
                <Link to="booking">الحجز</Link>
              </li>
              <li>
                <Link to="doctors">الأطباء</Link>
              </li>
              <li>
                <Link to="departments">الأقسام</Link>
              </li>
              <li>
                <Link to="contact">تواصل</Link>
              </li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h6 className="fw-bold mb-3">بيانات التواصل</h6>
            <ul className="list-unstyled d-grid gap-2 mb-0 site-footer__contact">
              <li>
                <i className="bi bi-telephone"></i>
                <a href="tel:01000000000">01000000000</a>
              </li>
              <li>
                <i className="bi bi-envelope"></i>
                <a href="mailto:info@clinic.com">info@clinic.com</a>
              </li>
              <li>
                <i className="bi bi-geo-alt"></i>
                <span>القاهرة - مدينة نصر</span>
              </li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h6 className="fw-bold mb-3">تابعنا</h6>
            <div className="d-flex flex-wrap gap-2 site-social mb-3">
              <a href="#" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" aria-label="YouTube">
                <i className="bi bi-youtube"></i>
              </a>
              <a href="#" aria-label="TikTok">
                <i className="bi bi-tiktok"></i>
              </a>
            </div>
            <div className="small site-footer__text">
              مواعيد الدعم الهاتفي يوميًا من 10:00 ص حتى 10:00 م.
            </div>
          </div>
        </div>
        <div className="site-footer__bottom mt-4 pt-3 d-flex flex-wrap gap-2 align-items-center justify-content-between small">
          <div>
            ©<span id="year"></span>
            المستوصف الطبي - جميع الحقوق محفوظة.
          </div>
          <div className="d-flex align-items-center gap-3">
            <a href="#privacy">سياسة الخصوصية</a>
            <a href="#terms">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
