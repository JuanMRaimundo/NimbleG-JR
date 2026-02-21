import { useState } from "react";
import { CandidateProfile } from "../../candidate/components/CandidateProfile";
import { JobList } from "../../jobs/components/JobsList";
import type { Candidate } from "../../candidate/models/candidateType";

export const Dashboard = () => {
	const [candidate, setCandidate] = useState<Candidate | null>(null);
	return (
		<main
			style={{
				padding: "20px",
				maxWidth: "800px",
				margin: "0 auto",
			}}
		>
			<header
				style={{
					marginBottom: "30px",
					borderBottom: "1px solid white",
					paddingBottom: "10px",
				}}
			>
				<h2>Nimble Gravity - Postulación</h2>
			</header>
			<section style={{ display: "flex", flexDirection: "row", gap: "100px" }}>
				<div>
					<CandidateProfile onCandidateFound={setCandidate} />
				</div>
				<div>
					<JobList candidate={candidate} />
				</div>
			</section>
		</main>
	);
};
