export default {
  strategies: {
    local: {
      endpoints: {
        login: {
          url: '/auth/login',
          method: 'post',
          propertyName: 'data.accessToken'
        },
        logout: { url: '/auth/logout', method: 'post' },
        user: {
          url: '/auth/me',
          method: 'get',
          propertyName: 'data'
        }
      }
    }
  },
  cookie: false,
  redirect: {
    login: '/login',
    logout: '/login',
    callback: '/login',
    home: false
  },
  rewriteRedirects: true,
}
