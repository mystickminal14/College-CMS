import { useQuery } from "@tanstack/react-query";
import { VACANCY_CACHE_KEY } from "../../../../constants";
import type { ApiErrorResponse, ApiResponse } from "../../../../services/apiTypes";
import type { JobVacancy } from "../../../../pages/job-vacancy/vacancy/model/VacancyModel";
import VacancyApi from "../../../../pages/job-vacancy/vacancy/services/VacancyService";

// The API has no single-vacancy route, so pick it from the public list.
const useGetVacancyById = (id: string) => {
  return useQuery<ApiResponse<JobVacancy[]>, ApiErrorResponse, ApiResponse<JobVacancy | undefined>>({
    queryKey: [VACANCY_CACHE_KEY, "all"],
    queryFn: () => VacancyApi.getAll("all"),
    select: (res) => ({ ...res, data: res.data?.find((vacancy) => vacancy.id === id) }),
    enabled: !!id,
  });
};

export default useGetVacancyById;
