import { marketstackApi } from "../api/marketstack.api";
import type {
  IMarketstackResponse,
  MarketstackData,
} from "../interfaces/IMarketstackResponse";

export const getMarketstatsByQuery = async (
  query: string,
  dateFrom: string,
  dateTo: string,
): Promise<MarketstackData[]> => {
  const response = await marketstackApi<IMarketstackResponse>("/eod", {
    params: {
      symbols: query,
      date_from: dateFrom,
      date_to: dateTo,
      limit: 1000,
    },
  });

  return response?.data.data;
};
