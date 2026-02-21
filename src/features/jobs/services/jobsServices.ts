import { apiFetch } from "../../../shared/services/api";
import type { BodyPostulation, Jobs } from "../models/jobsType";

export const getAllJobs = async (): Promise<Jobs[]> => {
	return await apiFetch<Jobs[]>("/api/jobs/get-list", "GET");
};

export const postPostulation = async (
	payload: BodyPostulation,
): Promise<{ ok: boolean }> => {
	return await apiFetch<{ ok: boolean }>(
		"/api/candidate/apply-to-job",
		"POST",
		payload,
	);
};
