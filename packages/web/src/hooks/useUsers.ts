import { useQuery } from "@tanstack/react-query";
import { UserService } from "@acme/core-sdk";

export function useMe() {
	return useQuery({
		queryKey: ["user", "me"],
		queryFn: () => UserService.userGetMe(),
		staleTime: 60_000
	});
}
