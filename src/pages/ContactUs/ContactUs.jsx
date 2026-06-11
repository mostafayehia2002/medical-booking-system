function ContactUs() {
  return (
    <section id="contact" className="py-5 border-top bg-body-tertiary">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold mb-1">تواصل معنا</h2>
          <p className="text-secondary mb-0">اترك بياناتك وسنرد عليك.</p>
        </div>
        <div className="row g-3">
          <div className="col-lg-6 d-flex">
            <form id="contactForm" className="card rounded-4 h-100 w-100">
              <div className="card-body p-4">
                <div className="mb-3">
                  <label className="form-label">الاسم</label>
                  <input className="form-control" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">الهاتف</label>
                  <input className="form-control" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">الرسالة</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    required
                  ></textarea>
                </div>
                <button className="btn btn-primary" type="submit">
                  إرسال
                </button>
                <div className="text-secondary small mt-2">
                  النموذج تجريبي (سيتم الربط لاحقًا).
                </div>
              </div>
            </form>
          </div>
          <div className="col-lg-6 d-flex">
            <div className="card rounded-4 h-100 w-100">
              <div className="card-body p-4">
                <h5 className="fw-bold">بيانات المستوصف</h5>
                <ul className="text-secondary mb-4">
                  <li>
                    <strong>الهاتف:</strong>
                    01000000000
                  </li>
                  <li>
                    <strong>العنوان:</strong>
                    القاهرة - مدينة نصر
                  </li>
                  <li>
                    <strong>الدفع:</strong>
                    عند الحضور
                  </li>
                </ul>
                <div className="ratio ratio-16x9 rounded-3 overflow-hidden border">
                  <iframe
                    title="موقع المستوصف على الخريطة"
                    src="https://www.google.com/maps?q=Nasr%20City%20Cairo&output=embed"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    allowfullscreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUs;
