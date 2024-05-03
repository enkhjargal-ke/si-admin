export const AwsConfigAuth = {
//    region: process.env.REACT_APP_AUTH_REGION,
//    userPoolId: process.env.REACT_APP_AUTH_USER_POOL_ID,
//    userPoolWebClientId: process.env.REACT_APP_AUTH_USER_POOL_WEB_CLIENT_ID,
   // mandatorySignIn: true,
   userConfig: {
      userPoolId: process.env.REACT_APP_AUTH_USER_POOL_ID,
      userPoolClientId: process.env.REACT_APP_AUTH_USER_POOL_WEB_CLIENT_ID,
   },
   cookieStorage: {
      domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
      path: '/',
      expires: 1,
      sameSite: 'lax', //'lax'
    //   secure: process.env.REACT_APP_AUTH_COOKIE_STORAGE_SECURE,
   },
   // authenticationFlowType: "USER_PASSWORD_AUTH",
}
