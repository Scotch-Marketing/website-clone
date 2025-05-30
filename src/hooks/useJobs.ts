import { useEffect, useState } from "react";

type Job = {
	id: string;
	title: string;
	absolute_url: string;
	departments: { name: string }[];
	location: { name: string };
};

export default function useJobs() {
	const [jobs, setJobs] = useState<Job[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchJobs = async () => {
			try {
				setLoading(true);
				const response = await fetch("https://boards-api.greenhouse.io/v1/boards/scotch/jobs?content=true");
				const data = await response.json();
				setJobs(data.jobs || []);
				setError(null);
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to fetch jobs");
				setJobs([]);
			} finally {
				setLoading(false);
			}
		};

		fetchJobs();
	}, []);

	return { jobs, loading, error, jobCount: jobs.length };
}
