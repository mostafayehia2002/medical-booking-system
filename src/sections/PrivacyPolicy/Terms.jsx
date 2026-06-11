function Terms() {
  return (
    <article id="terms" className="card rounded-4 h-100 policy-card">
      <div className="card-body p-4 p-lg-5">
        <div className="policy-card__header">
          <span className="policy-icon policy-icon--teal">
            <i className="bi bi-journal-check"></i>
          </span>
          <div>
            <h3 className="fw-bold mb-1">الشروط والأحكام</h3>
            <div className="policy-meta">وضوح كامل لقواعد الحجز</div>
          </div>
        </div>
        <p className="text-secondary mb-3">
          باستخدامك لنظام الحجز فأنت توافق على القواعد التالية.
        </p>
        <ul className="policy-list">
          <li>الحجز يعتمد على نظام الدور ويظهر الوقت التقديري بعد التأكيد.</li>
          <li>الدفع يتم عند الحضور داخل المستوصف وفق الأسعار المعلنة.</li>
          <li>يفضل الحضور قبل الموعد بـ 10 دقائق لضمان تنظيم الاستقبال.</li>
          <li>يمكن للمستوصف تعديل الموعد عند الضرورة مع إخطارك مسبقًا.</li>
          <li>عدم الحضور قد يؤثر على أولوية الحجز في المرات القادمة.</li>
        </ul>
        <div className="policy-note small">
          لأي استفسار، تواصل معنا عبر الهاتف أو الواتساب.
        </div>
      </div>
    </article>
  );
}

export default Terms;
