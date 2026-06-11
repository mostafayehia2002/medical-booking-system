function Booking() {
  return (
    <section id="booking" className="py-5 border-top">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold mb-1">الحجز (بالدور)</h2>
          <p className="text-secondary mb-0">
            بعد تأكيد الحجز ستظهر تفاصيل الحجز فورًا.
          </p>
        </div>
        <div className="row g-3">
          <div className="col-lg-7">
            <form id="bookingForm" className="card rounded-4" novalidate>
              <div className="card-body p-4">
                <div className="alert alert-info small mb-3">
                  <strong>معلومة:</strong>
                  لو عندك حساب وسجلت دخول، الاسم ورقم الهاتف هيتعبّوا تلقائيًا.
                </div>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">القسم</label>
                    <select id="deptSelect" className="form-select" required>
                      <option value="" disabled selected>
                        اختر القسم
                      </option>
                      <option value="internal">باطنة</option>
                      <option value="peds">أطفال</option>
                      <option value="derma">جلدية</option>
                    </select>
                    <div className="invalid-feedback">اختر القسم.</div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">الطبيب</label>
                    <select
                      id="doctorSelect"
                      className="form-select"
                      required
                      disabled
                    >
                      <option value="" disabled selected>
                        اختر الطبيب
                      </option>

                      <option
                        value="doc1"
                        data-dept="internal"
                        data-doc-name="د. أحمد علي"
                        data-dept-name="باطنة"
                        data-start="17:00"
                        data-avg="15"
                        data-fee-new="300"
                        data-fee-return="200"
                        data-days="0,2,4"
                      >
                        د. أحمد علي
                      </option>
                      <option
                        value="doc2"
                        data-dept="peds"
                        data-doc-name="د. سارة محمد"
                        data-dept-name="أطفال"
                        data-start="16:00"
                        data-avg="15"
                        data-fee-new="350"
                        data-fee-return="250"
                        data-days="1,3,5"
                      >
                        د. سارة محمد
                      </option>
                      <option
                        value="doc3"
                        data-dept="derma"
                        data-doc-name="د. كريم حسن"
                        data-dept-name="جلدية"
                        data-start="18:00"
                        data-avg="20"
                        data-fee-new="400"
                        data-fee-return="300"
                        data-days="2,4,6"
                      >
                        د. كريم حسن
                      </option>
                    </select>
                    <div className="invalid-feedback">اختر الطبيب.</div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">
                      التاريخ (الأيام المتاحة للطبيب)
                    </label>
                    <select
                      id="dateSelect"
                      className="form-select"
                      required
                      disabled
                    >
                      <option value="" disabled selected>
                        اختر التاريخ
                      </option>
                    </select>
                    <div className="invalid-feedback">اختر التاريخ.</div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">نوع الكشف</label>
                    <select id="typeSelect" className="form-select" required>
                      <option value="new">كشف</option>
                      <option value="return">إعادة كشف</option>
                    </select>
                    <div className="invalid-feedback">اختر نوع الكشف.</div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">اسم المريض</label>
                    <input
                      id="nameInput"
                      type="text"
                      className="form-control"
                      required
                      placeholder="اكتب الاسم"
                    />
                    <div className="invalid-feedback">
                      الاسم يجب أن يكون 3 أحرف على الأقل.
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">رقم الهاتف</label>
                    <input
                      id="phoneInput"
                      type="tel"
                      className="form-control"
                      required
                      placeholder="مثال: 010xxxxxxxx"
                    />
                    <div className="invalid-feedback">
                      رقم الهاتف غير صحيح. مثال: 010xxxxxxxx
                    </div>
                  </div>
                </div>
                <div className="d-flex flex-wrap gap-3 align-items-center justify-content-between mt-4">
                  <div className="p-3 rounded-3 border">
                    <div className="text-secondary small">السعر المتوقع</div>
                    <div className="fs-5 fw-bold" id="priceText">
                      —
                    </div>
                    <div className="text-secondary small">الدفع عند الحضور</div>
                  </div>
                  <div className="text-secondary small">
                    لا يوجد تعديل/إلغاء للمريض (عن طريق المستوصف فقط)
                  </div>
                  <button className="btn btn-primary" type="submit">
                    تأكيد الحجز
                  </button>
                </div>
              </div>
            </form>
          </div>
          <div className="col-lg-5">
            <div className="card rounded-4 mb-3 booking-steps">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3">خطوات الحجز السريع</h6>
                <ol className="steps-list mb-0">
                  <li>اختار القسم والطبيب.</li>
                  <li>حدّد التاريخ ونوع الكشف.</li>
                  <li>راجع رقم الدور والوقت التقديري.</li>
                </ol>
              </div>
            </div>
            <div id="bookingResult" className="card rounded-4 d-none">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">تم حجز دورك بنجاح</h5>
                <div className="row g-2" id="resultGrid"></div>
                <div id="printSheet" className="print-sheet" aria-hidden="true">
                  <div className="print-sheet__header">
                    <div>
                      <h4 className="mb-1">إيصال حجز - المستوصف الطبي</h4>
                      <div className="text-secondary small">
                        فرع مدينة نصر - القاهرة
                      </div>
                    </div>
                    <div className="print-sheet__meta">
                      <div>
                        رقم المرجع:
                        <strong id="printRef">-</strong>
                      </div>
                      <div>
                        تاريخ الإصدار:
                        <strong id="printIssuedAt">-</strong>
                      </div>
                    </div>
                  </div>
                  <table className="table table-sm mb-0 print-table">
                    <tbody id="printGrid"></tbody>
                  </table>
                  <div className="print-sheet__note">
                    يرجى إبراز هذه الورقة عند الاستقبال قبل الموعد التقديري بـ
                    10 دقائق.
                  </div>
                </div>
                <div className="d-flex gap-2 flex-wrap mt-3">
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    id="printBtn"
                  >
                    طباعة التفاصيل
                  </button>
                  <a className="btn btn-outline-primary" href="#booking">
                    حجز جديد
                  </a>
                </div>
                <div className="text-secondary small mt-2">
                  * الوقت المعروض تقديري لأن الحجز بالدور.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Booking;
