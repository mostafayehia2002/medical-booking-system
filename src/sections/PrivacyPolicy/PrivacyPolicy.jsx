function PrivacyPolicy() {
  return (
    <article id="privacy" className="card rounded-4 h-100 policy-card">
      <div className="card-body p-4 p-lg-5">
        <div className="policy-card__header">
          <span className="policy-icon">
            <i className="bi bi-shield-lock"></i>
          </span>
          <div>
            <h3 className="fw-bold mb-1">سياسة الخصوصية</h3>
            <div className="policy-meta">نلتزم بحماية معلومات المراجعين</div>
          </div>
        </div>
        <p className="text-secondary mb-3">
          نستخدم بياناتك فقط لتحسين تجربة الحجز وخدمة المتابعة الطبية.
        </p>
        <ul className="policy-list">
          <li>
            البيانات التي نجمعها: الاسم، رقم الهاتف، القسم، نوع الكشف، ووقت
            الموعد.
          </li>
          <li>
            نستخدم البيانات لتأكيد الحجز، ترتيب الدور، والتواصل في الحالات
            الضرورية.
          </li>
          <li>
            لا نشارك بياناتك مع أي طرف خارجي إلا عند الالتزام بالمتطلبات
            القانونية أو بتفويض منك.
          </li>
          <li>
            نحتفظ بالبيانات لفترة محدودة بهدف متابعة الحالات الطبية وضمان جودة
            الخدمة.
          </li>
          <li>
            لك الحق في تحديث بياناتك أو طلب حذفها عبر التواصل مع الاستقبال.
          </li>
        </ul>
        <div className="policy-note small">
          نطبق إجراءات حماية تقنية وتنظيمية للحفاظ على سرية معلوماتك.
        </div>
      </div>
    </article>
  );
}

export default PrivacyPolicy;
