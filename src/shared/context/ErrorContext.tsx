import { createContext, useState, type ReactNode, useContext } from "react";

interface ErrorContextType {
	errorMessage: string | null;
	showError: (message: string) => void;
	clearError: () => void;
}

const ErrorContext = createContext<ErrorContextType | null>(null);
//handle error para toda la app
export const ErrorProvider = ({ children }: { children: ReactNode }) => {
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const showError = (message: string) => {
		setErrorMessage(message);
		setTimeout(() => setErrorMessage(null), 5000);
	};

	const clearError = () => setErrorMessage(null);

	return (
		<ErrorContext.Provider value={{ errorMessage, showError, clearError }}>
			{children}
			{errorMessage && (
				<div
					style={{
						position: "fixed",
						bottom: "20px",
						right: "20px",
						backgroundColor: "red",
						color: "white",
						padding: "1rem 1.5rem",
						borderRadius: "8px",
						zIndex: 1000,
					}}
				>
					<span>{errorMessage}</span>
					<button
						onClick={clearError}
						style={{
							background: "transparent",
							border: "none",
							color: "white",
							cursor: "pointer",
							fontWeight: "bold",
						}}
					>
						Cerrar
					</button>
				</div>
			)}
		</ErrorContext.Provider>
	);
};

//hook para componentes
export const useError = () => {
	const context = useContext(ErrorContext);
	if (!context) {
		throw new Error("useError debe usarse dentro de un ErrorProvider");
	}
	return context;
};
