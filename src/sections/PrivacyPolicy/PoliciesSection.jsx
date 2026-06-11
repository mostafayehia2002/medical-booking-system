import PrivacyPolicy from "./PrivacyPolicy";
import Terms from "./Terms";
function PoliciesSection() {
  return (
    <section id="policies" className="py-5 border-top policy-section">
      <div className="container">
        <div className="policy-header mb-4">
          <div className="policy-eyebrow">معلومات قانونية</div>
          <h2 className="fw-bold mb-2 policy-title">
            سياسة الخصوصية والشروط والأحكام
          </h2>
          <p className="text-secondary mb-0 policy-subtitle">
            نلتزم بحماية بياناتك وتوضيح قواعد الحجز والمتابعة داخل المستوصف.
          </p>
        </div>
        <div className="row g-4 policy-grid">
          <div className="col-lg-6">
            <PrivacyPolicy />
          </div>
          <div className="col-lg-6">
            <Terms />
          </div>
        </div>
      </div>
    </section>
  );
}

export default PoliciesSection;
