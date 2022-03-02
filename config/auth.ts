export default {
  strategies: {
    local: {
      scheme: 'refresh',
      token: {
        property: 'data.token.accessToken',
      },
      refreshToken: {
        property: 'data.token.refreshToken',
        data: 'refreshToken',
      },
      user: {
        property: 'data',
      },
      endpoints: {
        login: { url: '/auth/login', method: 'post' },
        refresh: { url: '/auth/refresh', method: 'post' },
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
