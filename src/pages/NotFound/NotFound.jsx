function NotFound() {
  return (
    <section className="notfound">
      <div className="container py-5">
        <div className="notfound-card">
          <div className="notfound-badge">404</div>
          <h1 className="notfound-title">الصفحة غير موجودة</h1>
          <p className="notfound-text">
            تأكد من رابط الصفحة أو ارجع للصفحة الرئيسية.
          </p>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
