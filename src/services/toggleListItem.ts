import type { ListType, UserListRequest, UserListResponse } from "../types";
import { sessionApi } from "./sessionApi";

const toggleListItem = async (
  listType: ListType,
  accountId: number,
  session: string,
  mediaRequest: UserListRequest,
): Promise<UserListResponse> => {
  const res = await sessionApi.post<UserListResponse>(
    `/${accountId}/${listType}`,
    mediaRequest,
    { params: { session_id: session } },
  );

  return res.data;
};

export default toggleListItem;
