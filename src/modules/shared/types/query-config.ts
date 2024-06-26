import { UndefinedInitialDataOptions } from "@tanstack/react-query";

export type QueryConfig<T> = Omit<UndefinedInitialDataOptions<T>, "queryKey" | "queryFn">;