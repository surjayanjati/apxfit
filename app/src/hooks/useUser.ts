import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import type { User } from "../Interface/userInterface";
import { setUser, updateUser, clearUser } from "../store/userSlice";

export function useUser() {
  const user = useSelector((state: RootState) => state.user.user);
  const dispatch = useDispatch();

  return {
    user,
    setUser: (payload: User | null) => dispatch(setUser(payload)),
    updateUser: (payload: Partial<User>) => dispatch(updateUser(payload)),
    clearUser: () => dispatch(clearUser()),
  };
}
