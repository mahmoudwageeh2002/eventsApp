import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import { loginUser, registerUser, logout } from '../redux/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const authState = useSelector((state: RootState) => state.auth);

  const login = (email: string, password: string) => {
    return dispatch(loginUser({ email, password }));
  };

  const register = (email: string, password: string, name: string) => {
    return dispatch(registerUser({ email, password, name }));
  };

  const logoutUser = () => {
    dispatch(logout());
  };

  return {
    ...authState,
    login,
    register,
    logout: logoutUser,
  };
};
