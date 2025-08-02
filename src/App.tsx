import "./App.scss";
import { Route, Routes } from "react-router";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import SurveyPage from "./pages/SurveyPage/SurveyPage";
import ReviewPage from "./pages/ReviewPage/ReviewPage";

function App() {
	return (
		<>
			<Routes>
				<Route path="/" element={<LoginPage />} />
				<Route path="/register" element={<RegisterPage />} />
				<Route path="/survey" element={<SurveyPage />} />
				<Route path="/review" element={<ReviewPage />} />
			</Routes>
		</>
	);
}

export default App;
