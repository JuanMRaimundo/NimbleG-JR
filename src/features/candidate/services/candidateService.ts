import { apiFetch } from "../../../shared/services/api";
import type { Candidate } from "../models/candidateType";

export const getCandidateByEmail = async (
	email: string,
): Promise<Candidate> => {
	return await apiFetch<Candidate>(
		`/api/candidate/get-by-email?email=${email}`,
		"GET",
	);
};
