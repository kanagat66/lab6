import { useParams } from "react-router-dom";
import { courses } from "./data";
import './App.css';

function CourseDetail() {
    const { id } = useParams();
    const course = courses.find(c => c.id === Number(id));

    if (!course) {
        return <div>Course not found</div>;
    }

    return (
        <div>
            <h2>{course.name}</h2>
            <p>Instructor: {course.instructor}</p>
            <p>{course.description}</p>
        </div>
    );
}

export default CourseDetail;