import StudentCard from "./StudentCard";
import students from "../../data/students.json";

export default function Students({ params }) {

  return (
    <>
      <main>
          <h1>Students</h1>

        <section className="student-item">

          {students.map(std => (
            <StudentCard key={std.id} student={std} />
          ))}
        </section>
      </main>
    </>
  );
}


