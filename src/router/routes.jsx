import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import WorkoutPlan from "../pages/WorkoutPlan";

const RoutesPath = () => {
    return (
        <Router>
            <Routes>
                <Route index element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/workout-plan" element={<WorkoutPlan />} />
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    )
}


export default RoutesPath;