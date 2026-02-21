import { useState } from "react";
import type { Jobs } from "../models/jobsType";
import { useError } from "../../../shared/context/ErrorContext";
import { postPostulation } from "../services/jobsServices";

interface JobItemProps {
	job: Jobs;
	candidateId?: string;
	uuid?: string;
	applicationId?: string;
}

export const JobItem = ({
	job,
	candidateId,
	uuid,
	applicationId,
}: JobItemProps) => {
	const [repoUrl, setRepoUrl] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSuccess, setIsSuccess] = useState(false);
	const { showError } = useError();
	const postulationSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!candidateId || !uuid || !applicationId) {
			showError(
				"Por favor, buscá tus datos de candidato en la sección de la izquierda.",
			);
			return;
		}
		setIsSubmitting(true);
		try {
			await postPostulation({
				uuid,
				jobId: job.id,
				candidateId,
				repoUrl,
				applicationId,
			});
			setIsSuccess(true);
		} catch (error) {
			showError(`Hubo un error al postularte en ${job.title}`);
		} finally {
			setIsSubmitting(false);
		}
	};

	if (isSuccess) {
		return (
			<div
				style={{
					padding: "12px",
					borderBottom: "1px solid grey",
					color: "green",
					fontWeight: "bold",
				}}
			>
				¡Te postulaste correctamente a {job.title}!
			</div>
		);
	}
	return (
		<form
			onSubmit={postulationSubmit}
			style={{
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				padding: "12px",
				borderBottom: "1px solid white",
				gap: "15px",
			}}
		>
			<div style={{ flex: 1 }}>
				<h5 style={{ margin: 0, color: "white" }}>{job.title}</h5>
			</div>
			<input
				type="url"
				placeholder="link de tu repo ('https://github...')"
				value={repoUrl}
				onChange={(e) => setRepoUrl(e.target.value)}
				required
				style={{ flex: 1, padding: "6px" }}
			/>
			<button
				type="submit"
				disabled={isSubmitting}
				style={{
					padding: "6px 12px",
					cursor: isSubmitting ? "not-allowed" : "pointer",
				}}
			>
				{isSubmitting ? "Enviando..." : "Enviar"}
			</button>
		</form>
	);
};
