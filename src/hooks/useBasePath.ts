import { useRouter } from "next/router";

export default function useBasePath(defaultPath: string) {
	const router = useRouter();
	const basePath = router.asPath.split("/")[1];

	return basePath || defaultPath;
}
