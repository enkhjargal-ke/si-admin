// import { useEffect } from 'react';
import { Amplify, Auth } from 'aws-amplify'
import { AwsConfigAuth } from 'utils/config/auth'
import { useCookies } from 'react-cookie'
import axios from 'axios'
import { getJwt } from 'utils/request'
import { useAuth, setDate } from 'utils/hooks/useZustand'
import messageAlert from 'utils/MessageAlert'

Amplify.configure({ Auth: AwsConfigAuth })

const useIninitalHook = () => {
   const [, setCookie] = useCookies(['jwt'])
   const { setAuth, setInitial } = useAuth()

   function fetchMe() {
      axios
         .get(window.urls.auth + 'user/me', { headers: { Authorization: `Bearer ${getJwt()}` } })
         .then((resMe) => {
            // if(resMe?.data?.data.type === "SUPER"){
            //     messageAlert('Нэвтрэх боломжгүй хэрэглэгч байна!', 'error')
            //     signOut()
            // }
            // setUser(resMe?.data?.data ?? null);
            setAuth((prev) => ({ ...prev, user: resMe?.data?.data ?? null }))
         })
         .catch((err) => {
            messageAlert('Өөрийн мэдээллийг татахад алдаа гарлаа', 'error')
            return err
         })
         .finally(() => setAuth((prev) => ({ ...prev, isLoading: false })))
   }

   const AfterSign = (res) => {
      setAuth((prev) => ({ ...prev, isAuthenticated: true }))
      setCookie('jwt', res.signInUserSession.accessToken.jwtToken, {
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
      fetchMe()
   }

   const signOut = async () => {
      setAuth((prev) => ({ ...prev, isLoading: true }))
      try {
         await Auth.signOut({ global: true })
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

   const signIn = async (username, password) => {
      try {
         const user = await Auth.signIn(username, password)
         AfterSign(user)
         return { success: true, user: user }
      } catch (error) {
         const confirm = JSON.parse(JSON.stringify(error))?.code
         if (confirm === 'UserNotConfirmedException') {
            return { success: false, message: 'Баталгаажуулалт хийгдээгүй хэрэглэгч байна', type: confirm }
         } else if (confirm === 'NotAuthorizedException') {
            return { success: false, message: 'Нэвтрэх нэр эсвэл нууц үг буруу байна' }
         } else {
            return { success: false, message: error.message }
         }
      }
   }

   const completeNewPassword = async (username, oldPassword, newPassword) => {
      try {
         const user = await Auth.signIn(username, oldPassword)
         if (user.challengeName === 'NEW_PASSWORD_REQUIRED') {
            const res = await Auth.completeNewPassword(user, newPassword)
            if (res.challengeName === undefined) {
               return { success: true, message: '' }
            } else {
               return {
                  success: false,
                  message: res.challengeName,
               }
            }
         }
      } catch (error) {
         return {
            success: false,
            message: error.message,
         }
      }
   }

   return { signOut, signIn, completeNewPassword, AfterSign }
}

export default useIninitalHook
