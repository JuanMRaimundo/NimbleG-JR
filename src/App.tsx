import { Dashboard } from "./features/dashboard/components/Dashboard";
import { ErrorProvider } from "./shared/context/ErrorContext";

function App() {
	return (
		<ErrorProvider>
			<Dashboard />
		</ErrorProvider>
	);
}

export default App;
