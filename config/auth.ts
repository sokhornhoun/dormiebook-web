export default {
  strategies: {
    local: {
      token: {
        property: 'data.token.accessToken',
      },
      user: {
        property: 'data',
      },
      endpoints: {
        login: { url: '/auth/login', method: 'post' },
        logout: { url: '/auth/logout', method: 'post' },
        user: { url: '/auth/me', method: 'get' },
      },
    },
  },
  cookie: false,
  redirect: {
    login: '/login',
    logout: '/login',
    callback: '/login',
    home: false,
  },
  rewriteRedirects: true,
}
