import Cookies from "js-cookie";

export const UserLogout = (): void => {
  // Clear xircls_user_token from localStorage (or sessionStorage if used)
  localStorage.removeItem('userPermission');
  sessionStorage.removeItem('userPermission');
  sessionStorage.removeItem('isLoad');
  // Clear the 'xircls_user_token' cookie using js-cookie
  Cookies.remove('xircls_user_token');

  // Optionally, you can clear all cookies by iterating over them
  Object.keys(Cookies.get()).forEach((cookie) => {
    Cookies.remove(cookie);
  });

  // Redirect to the login page or perform other actions if necessary
  // window.location.href = '/login';
};
