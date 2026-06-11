import { Link } from "react-router";
import heroImage from "../../assets/hero.svg";

function Hero() {
  return (
    // Hero
    <>
      <header className="py-5">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-7">
              <div className="p-4 p-lg-5 rounded-4 hero-surface h-100">
                <h1 className="fw-bold mb-2">احجز دورك أونلاين بسهولة</h1>
                <p className="text-secondary mb-4">
                  اختر القسم والطبيب ونوع الكشف (كشف / إعادة)، وسيظهر لك رقم
                  الدور والوقت التقديري فورًا بعد الحجز. الدفع عند الحضور، ولا
                  يوجد تعديل/إلغاء للمريض (عن طريق المستوصف فقط).
                </p>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  <Link className="btn btn-primary" to="booking">
                    احجز الآن
                  </Link>
                  <Link className="btn btn-outline-secondary" to="doctors">
                    عرض الأطباء
                  </Link>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <span className="badge text-bg-light border text-secondary">
                    فرع واحد
                  </span>
                  <span className="badge text-bg-light border text-secondary">
                    الدفع عند الحضور
                  </span>
                  <span className="badge text-bg-light border text-secondary">
                    الحجز بالدور
                  </span>
                </div>
                <img
                  src={heroImage}
                  className="hero-img mt-4"
                  alt="صورة تعبيرية للمستوصف"
                  width="900"
                  height="420"
                  decoding="async"
                />
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card rounded-4 h-100">
                <div className="card-body p-4 work-hours-card">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h5 className="fw-bold mb-0">مواعيد العمل</h5>
                    <span className="badge rounded-pill text-bg-success">
                      متاح الآن
                    </span>
                  </div>
                  <div className="work-hours-grid mb-3">
                    <div className="work-row">
                      <span className="work-day">السبت - الخميس</span>
                      <span className="work-time">10:00 ص - 10:00 م</span>
                    </div>
                    <div className="work-row">
                      <span className="work-day">الجمعة</span>
                      <span className="work-time">02:00 م - 10:00 م</span>
                    </div>
                    <div className="work-row">
                      <span className="work-day">خدمة الاستقبال</span>
                      <span className="work-time">قبل الموعد بـ 10 دقائق</span>
                    </div>
                  </div>
                  <div className="work-note small">
                    مواعيد الأطباء قد تختلف حسب القسم، ويظهر الوقت التقديري
                    النهائي بعد تأكيد الحجز.
                  </div>
                  <div className="work-extra mt-3">
                    <div className="row g-2 mb-3">
                      <div className="col-6">
                        <div className="mini-service">
                          <i className="bi bi-shield-check"></i>
                          <div>
                            <div className="mini-service__title">حجز آمن</div>
                            <div className="mini-service__text">
                              بياناتك محفوظة
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="mini-service">
                          <i className="bi bi-clock-history"></i>
                          <div>
                            <div className="mini-service__title">
                              تأكيد فوري
                            </div>
                            <div className="mini-service__text">
                              رقم الدور مباشر
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="d-grid gap-2">
                      <Link className="btn btn-primary" to="booking">
                        احجز موعدك الآن
                      </Link>
                      <Link className="btn btn-outline-secondary" to="contact">
                        استفسار سريع
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <section className="pb-5">
        <div className="container">
          <div className="trust-strip rounded-4 p-3 p-lg-4">
            <div className="row g-3 text-center text-lg-start">
              <div className="col-6 col-lg-3">
                <div className="trust-item">
                  <div className="trust-number">12+</div>
                  <div className="trust-label">سنة خبرة</div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="trust-item">
                  <div className="trust-number">35K</div>
                  <div className="trust-label">حالة متابعة</div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="trust-item">
                  <div className="trust-number">3</div>
                  <div className="trust-label">تخصصات رئيسية</div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="trust-item">
                  <div className="trust-number">15 د</div>
                  <div className="trust-label">متوسط زمن الكشف</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Hero;
