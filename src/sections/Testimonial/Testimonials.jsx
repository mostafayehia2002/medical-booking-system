import TestimonialCard from "../../components/TestimonialCard";
function Testimonials() {
  return (
    <section id="testimonials" className="py-5 border-top">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold mb-1">آراء المرضى</h2>
          <p className="text-secondary mb-0">
            انطباعات حقيقية من زوار العيادة عن سرعة الحجز وجودة الخدمة.
          </p>
        </div>
        <div className="row g-3">
          <TestimonialCard
            name="سارة أحمد"
            stars={5}
            review="كانت تجربتي رائعة! الحجز كان سريعًا والخدمة ممتازة. أنصح الجميع بزيارة العيادة."
          />
          <TestimonialCard
            name="محمد علي"
            stars={4}
            review="الخدمة كانت جيدة جدًا، لكن كان بإمكانهم تحسين وقت الانتظار قليلاً."
          />
          <TestimonialCard
            name="ليلى حسن"
            stars={3}
            review="فريق العمل كان ودودًا ومحترفًا. سأعود بالتأكيد!"
          />
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
