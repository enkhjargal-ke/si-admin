import { useEffect } from 'react'
import { Amplify } from 'aws-amplify'
import { AwsConfigAuth } from 'utils/config/auth' // depricated
import { useCookies } from 'react-cookie'
import axios from 'axios'
import { useAuth, setDate } from 'utils/hooks/useZustand'
import messageAlert from 'utils/MessageAlert'
import { getCurrentUser, signIn, signOut, fetchAuthSession, confirmSignIn } from 'aws-amplify/auth'
import { CookieStorage } from 'aws-amplify/utils'
import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito'

export const AwsConfig = {
   Cognito: AwsConfigAuth.userConfig,
}

Amplify.configure({ Auth: AwsConfig })
cognitoUserPoolsTokenProvider.setKeyValueStorage(new CookieStorage(AwsConfigAuth.cookieStorage))

export const useAuthHook = () => {
   const [, setCookie] = useCookies(['jwt'])
   const { setAuth, setInitial } = useAuth()

   function fetchMe(jwt) {
      axios
         .get(window.urls.auth + 'user/me', { headers: { Authorization: `Bearer ${jwt}` } })
         .then((resMe) => {
            setAuth((prev) => ({ ...prev, user: resMe?.data?.data ?? null }))
         })
         .catch((err) => {
            messageAlert('Өөрийн мэдээллийг татахад алдаа гарлаа', 'error')
            return err
         })
         .finally(() => setAuth((prev) => ({ ...prev, isLoading: false })))
   }

   const handleSignOut = async () => {
      setAuth((prev) => ({ ...prev, isLoading: true }))
      try {
         await signOut({ global: true })
         setInitial()
         return { success: true, message: '' }
      } catch (error) {
         return { success: false, message: 'LOGOUT FAIL' }
      } finally {
         setAuth((prev) => ({ ...prev, isLoading: false }))
         setInitial()
         // window.location.reload();
      }
   }

   async function currentSession() {
      try {
         const { accessToken } = (await fetchAuthSession()).tokens ?? {}
         setAuth((prev) => ({ ...prev, isAuthenticated: true }))
         setCookie('jwt', accessToken.toString(), {
            path: '/',
            expires: setDate(365),
            domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
            sameSite: 'lax',
         })
         setCookie('cUrl', process.env.REACT_APP_URL_CONTENT.replace(`https://`, ''), {
            path: '/',
            expires: setDate(365),
            domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
            sameSite: 'lax',
         })

         fetchMe(accessToken.toString())
      } catch (error) {
         handleSignOut()
      }
   }

   const handleSignIn = async (username, password) => {
      try {
         const { isSignedIn, nextStep,  } = await signIn({ username, password, options: { authFlowType: 'USER_PASSWORD_AUTH' } })

         if (isSignedIn) {
            currentSession()
            return { success: true }
         } else {
            return { success: false, type: nextStep.signInStep }
         }
      } catch (error) {
         const confirm = JSON.parse(JSON.stringify(error)).name
         return { success: false, type: confirm }
      }
   }

   const signInWithConfirm = async (totp) => {
      try {
         const output = await confirmSignIn({
            challengeResponse: totp,
         })
         return output
      } catch (error) {
         return JSON.parse(JSON.stringify(error))?.name
      }
   }

   async function checkAuth() {
      try {
         const { username } = await getCurrentUser()
         if (username) {
            currentSession()
         }
      } catch (error) {
         handleSignOut()
      }
   }

   return { checkAuth, handleSignOut, handleSignIn, signInWithConfirm, currentSession }
}

export const InitialWrapper = ({ children }) => {
   const { checkAuth } = useAuthHook()

   useEffect(() => {
      checkAuth()
   }, [])

   return children
}

// export default InitialWrapper
