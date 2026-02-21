export interface Jobs {
	id: string;
	title: string;
}

export interface BodyPostulation {
	uuid: string;
	jobId: string;
	candidateId: string;
	repoUrl: string;
	applicationId: string;
}
