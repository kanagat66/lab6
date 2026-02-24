import { Link } from "react-router-dom";
import { courses } from "./data";
import './App.css';

function Courses() {
    return (
        <ul>
            {courses.map((c) => (
                <li key={c.id}>
                    <Link to={`/courses/${c.id}`}>{c.name}</Link>
                </li>
            ))}
        </ul>
    );
}

export default Courses;