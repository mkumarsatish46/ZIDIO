import { setUser, setToken } from './userSlice';
import API from '../utils/api';
import { getToken } from '../utils/auth';

export const rehydrateUser = () => async (dispatch) => {
  const token = getToken();
  if (token) {
    dispatch(setToken(token));
    try {
      const res = await API.get('/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      dispatch(setUser(res.data.user));
    } catch (err) {
      // token invalid or expired
      dispatch(setToken(null));
      dispatch(setUser(null));
    }
  }
};
