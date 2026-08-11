import { useAuth0 } from "@auth0/auth0-react";

export const useAuth = () => {
  const { user, isLoading, isAuthenticated, loginWithRedirect, logout } = useAuth0();

  return {
    user: isAuthenticated && user ? { name: user.name ?? user.email ?? "there" } : null,
    isLoading,
    login: () => loginWithRedirect(),
    register: () => loginWithRedirect({ authorizationParams: { screen_hint: "signup" } }),
    logout: () => logout({ logoutParams: { returnTo: window.location.origin } }),
  };
};
