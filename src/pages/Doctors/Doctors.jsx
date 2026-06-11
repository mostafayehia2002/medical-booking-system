import DoctorCard from "../../components/DoctorCard";
function Doctors() {
  return (
    <section id="doctors" className="py-5 border-top bg-body-tertiary">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold mb-1">الأطباء</h2>
          <p className="text-secondary mb-0">فلتر بالقسم ثم اضغط “احجز”.</p>
        </div>
        <div className="row g-3 align-items-end mb-3">
          <div className="col-md-4">
            <label className="form-label text-secondary">فلترة بالقسم</label>
            <select id="doctorDeptFilter" className="form-select">
              <option value="all">كل الأقسام</option>
              <option value="internal">باطنة</option>
              <option value="peds">أطفال</option>
              <option value="derma">جلدية</option>
            </select>
          </div>
        </div>
        <div className="row g-3" id="doctorsGrid">
          <DoctorCard
            id="doc1"
            img="./images/doc1.webp"
            name="أحمد علي"
            specialty="أخصائي باطنة عامة"
            department="باطنة"
            days="الأحد - الثلاثاء - الخميس"
            startTime="17:00"
            price="كشف 300 | إعادة 200"
          />
          <DoctorCard
            id="doc2"
            img="./images/doc2.webp"
            name="سارة محمد"
            specialty="أخصائية أطفال"
            department="أطفال"
            days="الإثنين - الأربعاء - الجمعة"
            startTime="16:00"
            price="كشف 350 | إعادة 250"
          />
          <DoctorCard
            id="doc3"
            img="./images/doc3.webp"
            name="كريم حسن"
            specialty="أخصائي جلدية وتجميل"
            department="جلدية"
            days="الثلاثاء - الخميس - السبت"
            startTime="18:00"
            price="كشف 400 | إعادة 300"
          />
          <DoctorCard
            id="doc4"
            img="./images/doc4.webp"
            name="ليلى عبد الله"
            specialty="أخصائية باطنة وأمراض مزمنة"
            department="باطنة"
            days="الأحد - الأربعاء - الجمعة"
            startTime="17:30"
            price="كشف 350 | إعادة 250"
          />
          <DoctorCard
            id="doc5"
            img="./images/doc5.webp"
            name="محمد سامي"
            specialty="أخصائي أطفال حديثي الولادة"
            department="أطفال"
            days="الإثنين - الخميس - السبت"
            startTime="15:30"
            price="كشف 400 | إعادة 300"
          />
          <DoctorCard
            id="doc6"
            img="./images/doc6.webp"
            name="نور الهدى علي"
            specialty="أخصائية جلدية وأمراض مناعية"
            department="جلدية"
            days="الأحد - الثلاثاء - الجمعة"
            startTime="18:30"
            price="كشف 450 | إعادة 350"
          />
        </div>
      </div>
    </section>
  );
}

export default Doctors;
