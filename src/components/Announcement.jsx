function Announcement() {
  return (
    //Announcement / News Ticker
    <div className="announce border-bottom">
      <div className="container d-flex gap-3 align-items-center py-2">
        <span className="badge text-bg-primary px-3 py-2">تنبيهات</span>
        <div className="announce__viewport" aria-label="شريط الأخبار">
          <div className="announce__track">
            <span className="announce__item">
              خصم 10% على إعادة الكشف يوم الثلاثاء
            </span>
            <span className="announce__sep">•</span>

            <span className="announce__item">
              د. كريم حسن متاح السبت من 6م إلى 10م
            </span>
            <span className="announce__sep">•</span>
            <span className="announce__item">
              يرجى الحضور قبل الوقت التقديري بـ 10 دقائق
            </span>
            <span className="announce__sep">•</span>
            <span className="announce__item">
              خصم 10% على إعادة الكشف يوم الثلاثاء
            </span>
            <span className="announce__sep">•</span>
            <span className="announce__item">
              د. كريم حسن متاح السبت من 6م إلى 10م
            </span>
            <span className="announce__sep">•</span>
            <span className="announce__item">
              يرجى الحضور قبل الوقت التقديري بـ 10 دقائق
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Announcement;
