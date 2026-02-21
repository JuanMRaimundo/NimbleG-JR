import { useEffect, useState } from "react";
import type { Jobs } from "../models/jobsType";
import { useError } from "../../../shared/context/ErrorContext";
import { getAllJobs } from "../services/jobsServices";
import { JobItem } from "./JobItem";
import type { Candidate } from "../../candidate/models/candidateType";

interface JobListProps {
	candidate: Candidate | null;
}

export const JobList = ({ candidate }: JobListProps) => {
	const [jobs, setJobs] = useState<Jobs[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const { showError } = useError();

	useEffect(() => {
		const fetchJobs = async () => {
			try {
				const data = await getAllJobs();
				setJobs(data);
			} catch (error) {
				showError("No se pudo cargar la lista de búsquedas abiertas.");
			} finally {
				setIsLoading(false);
			}
		};
		fetchJobs();
	}, [showError]);

	if (isLoading) return <p>Cargando listado...</p>;
	if (jobs.length === 0)
		return <p>No hay búsquedas abiertas en este momento.</p>;

	return (
		<div
			style={{
				border: "1px solid grey",
				borderRadius: "8px",
				maxWidth: "600px",
				padding: "20px",
			}}
		>
			<h3 style={{ marginTop: 0 }}>Búsquedas activas</h3>

			<div style={{ display: "flex", flexDirection: "column" }}>
				{jobs.map((job) => (
					<JobItem
						key={job.id}
						job={job}
						candidateId={candidate?.candidateId}
						uuid={candidate?.uuid}
						applicationId={candidate?.applicationId}
					/>
				))}
			</div>
		</div>
	);
};
