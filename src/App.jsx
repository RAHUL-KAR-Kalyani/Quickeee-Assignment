import Header from "./components/Header";
import Footer from "./components/Footer";
import AppRouter from "./routes/AppRouter";
import { BrowserRouter } from "react-router-dom";

const App = () => {
	return (
		<BrowserRouter>
			<div className="flex min-h-screen flex-col bg-[#FAF9F6]">
				
				<Header />

				<main className="flex-1">
					<AppRouter />
				</main>

				<Footer />

			</div>
		</BrowserRouter>
	);
};

export default App;
