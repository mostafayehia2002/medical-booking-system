import DepartmentCard from "../../components/DepartmentCard";
function Departments() {
  return (
    <section id="departments" className="py-5 border-top">
      <div className="container">
        <div className="mb-4">
          <h2 className="fw-bold mb-1">الأقسام</h2>
          <p className="text-secondary mb-0">
            اختر القسم المناسب وتعرّف على الأطباء.
          </p>
        </div>
        <div className="row g-3">
          <DepartmentCard
            id={"1"}
            name={"الباطنة"}
            description={"تشخيص وعلاج وجع البطن والمعدة "}
          />
          <DepartmentCard
            id={"1"}
            name={"الباطنة"}
            description={"تشخيص وعلاج وجع البطن والمعدة "}
          />
          <DepartmentCard
            id={"1"}
            name={"الباطنة"}
            description={"تشخيص وعلاج وجع البطن والمعدة "}
          />
          <DepartmentCard
            id={"1"}
            name={"الباطنة"}
            description={"تشخيص وعلاج وجع البطن والمعدة "}
          />
          <DepartmentCard
            id={"1"}
            name={"الباطنة"}
            description={"تشخيص وعلاج وجع البطن والمعدة "}
          />
          <DepartmentCard
            id={"1"}
            name={"الباطنة"}
            description={"تشخيص وعلاج وجع البطن والمعدة "}
          />
          <DepartmentCard
            id={"1"}
            name={"الباطنة"}
            description={"تشخيص وعلاج وجع البطن والمعدة "}
          />
        </div>
      </div>
    </section>
  );
}

export default Departments;
