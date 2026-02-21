import { useState } from "react";
import { getCandidateByEmail } from "../services/candidateService";
import type { Candidate } from "../models/candidateType";
import { useError } from "../../../shared/context/ErrorContext";

interface CandidateProfileProps {
	onCandidateFound: (data: Candidate) => void;
}

export const CandidateProfile = ({
	onCandidateFound,
}: CandidateProfileProps) => {
	const [emailInput, setEmailInput] = useState("");
	const [candidate, setCandidate] = useState<Candidate | null>(null);
	const [isLoading, setIsLoading] = useState(false);

	const { showError } = useError();

	const searchCandidate = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!emailInput.trim()) return;

		setIsLoading(true);
		setCandidate(null);

		try {
			const data = await getCandidateByEmail(emailInput);
			setCandidate(data);
			onCandidateFound(data);
		} catch (error) {
			showError(
				"No se pudo encontrar el candidato. Revisá el email ingresado.",
			);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div
			style={{
				padding: "20px",
				border: "1px solid grey",
				borderRadius: "8px",
				maxWidth: "500px",
				marginBottom: "20px",
			}}
		>
			<h3>Mis datos como Postulante</h3>

			<form
				onSubmit={searchCandidate}
				style={{ display: "flex", gap: "10px", marginBottom: "15px" }}
			>
				<input
					type="email"
					placeholder="tu@email.com"
					value={emailInput}
					onChange={(e) => setEmailInput(e.target.value)}
					disabled={isLoading}
					style={{ flex: 1, padding: "8px" }}
				/>
				<button
					type="submit"
					disabled={isLoading}
					style={{ padding: "8px 16px", cursor: "pointer" }}
				>
					{isLoading ? "Buscando..." : "Traer datos"}
				</button>
			</form>

			{candidate && (
				<div
					style={{
						backgroundColor: "white",
						color: "black",
						padding: "15px",
						borderRadius: "4px",
					}}
				>
					<p style={{ margin: "5px 0" }}>
						<strong>Candidato:</strong> {candidate.firstName}{" "}
						{candidate.lastName}
					</p>
					<p style={{ margin: "5px 0" }}>
						<strong>ID:</strong> {candidate.candidateId}
					</p>
					<p style={{ margin: "5px 0" }}>
						<strong>Email:</strong> {candidate.email}
					</p>
				</div>
			)}
		</div>
	);
};
