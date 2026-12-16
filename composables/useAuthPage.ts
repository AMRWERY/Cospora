const AUTH_PAGES = ["register", "forget-password"];

export const useAuthPage = () => {
  const route = useRoute();
  const getRouteBaseName = useRouteBaseName();

  // base name = route name without the i18n locale suffix
  const isAuthPage = computed(() => AUTH_PAGES.includes(getRouteBaseName(route) ?? ""));

  return { isAuthPage };
};
