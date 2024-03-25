import { useEffect } from 'react'
import { Amplify } from 'aws-amplify'
// import { AwsConfigAuth } from 'utils/config/auth' // depricated
import { useCookies } from 'react-cookie'
import axios from 'axios'
import { useAuth, setDate } from 'utils/hooks/useZustand'
import messageAlert from 'utils/MessageAlert'
import { getCurrentUser, signIn, signOut, fetchAuthSession } from 'aws-amplify/auth'

export const AwsConfigAuth = {
   Cognito: {
      userPoolId: process.env.REACT_APP_AUTH_USER_POOL_ID,
      userPoolClientId: process.env.REACT_APP_AUTH_USER_POOL_WEB_CLIENT_ID,
   },
}

Amplify.configure({ Auth: AwsConfigAuth })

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
            sameSite: 'Lax',
         })
         setCookie('cUrl', process.env.REACT_APP_URL_CONTENT.replace(`https://`, ''), {
            path: '/',
            expires: setDate(365),
            domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
            sameSite: 'Lax',
         })

         fetchMe(accessToken.toString())
      } catch (error) {
         handleSignOut()
      }
   }

   const handleSignIn = async (username, password) => {
      try {
         const { isSignedIn } = await signIn({ username, password, options: { authFlowType: 'USER_PASSWORD_AUTH' } })

         if (isSignedIn) {
            currentSession()
            return { success: true }
         }
      } catch (error) {
         const confirm = JSON.parse(JSON.stringify(error))?.code
         if (confirm === 'UserNotConfirmedException') {
            return { success: false, message: 'Баталгаажуулалт хийгдээгүй хэрэглэгч байна', type: confirm }
         } else if (confirm === 'NotAuthorizedException') {
            return { success: false, message: 'Нэвтрэх нэр эсвэл нууц үг буруу байна' }
         } else {
            // return { success: false, message: error.message }
            return { success: false, message: "Нэвтрэх нэр эсвэл нууц үг буруу байна" }
         }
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

   return { checkAuth, handleSignOut, handleSignIn }
}

const InitialWrapper = ({ children }) => {
   const { checkAuth } = useAuthHook()

   useEffect(() => {
      checkAuth()
   }, [])

   return children
}

export default InitialWrapper
