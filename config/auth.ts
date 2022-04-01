export default {
  localStorage: {
    prefix: 'boomar.auth.'
  },
  strategies: {
    local: {
      scheme: 'refresh',
      token: {
        property: 'data.token.accessToken',
        maxAge: 'data.token.expiresToken',
      },
      refreshToken: {
        property: 'data.token.refreshToken',
        data: 'refreshToken',
        maxAge: 'data.token.expiresTokenRefresh',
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
