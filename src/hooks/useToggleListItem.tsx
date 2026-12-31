import { useMutation } from "@tanstack/react-query";
import type { ListType, UserListRequest } from "../types";
import toggleListItem from "../services/toggleListItem";

const useToggleListItem = (
  listType: ListType,
  accountId: number,
  session: string,
) => {
  return useMutation({
    mutationFn: (mediaRequest: UserListRequest) =>
      toggleListItem(listType, accountId, session, mediaRequest),
    mutationKey: [listType],
  });
};

export default useToggleListItem;
