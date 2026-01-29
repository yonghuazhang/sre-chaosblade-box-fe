import request from "utils/request/request";
import { getRequirePrefix } from "utils/util";
import { useRequest } from "ahooks";

const prefix = getRequirePrefix();

//GET:/mcp/GetApplications  ==> Service:getApplications
export async function getApplications(data: { [key: string]: any }) {
  return await request(`${prefix}/mcp/GetApplications`, {
    method: "POST",
    data,
  }).then(
    (res) => res,
    () => {
      return [
        { label: "user-service", value: "user-service" },
        { label: "payment-service", value: "payment-service" },
        { label: "order-service", value: "order-service" },
        { label: "inventory-service", value: "inventory-service" },
        { label: "notification-service", value: "notification-service" },
      ];
    },
  );
}
export function useGetApplications() {
  return useRequest(
    (params: { [key: string]: any }) => getApplications(params),
    {
      manual: true,
    },
  );
}
