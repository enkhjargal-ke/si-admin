// Log every time state is changed
import { create } from 'zustand'
import { getThemeSettings } from 'utils/config/themeSettings'
import { Cookies } from 'react-cookie'
import { getWebId } from 'utils/request'

// const log = (config) => (set, get, api) =>
//    config(
//       (...args) => {
//          // console.log('  applying', args);
//          console.log('  new state', get());
//          localStorage.setItem('theme_asset', JSON.stringify(getThemeSettings(get()?.darkMode)));
//          localStorage.setItem('dark', get()?.darkMode);
//          return set(...args);
//       },
//       get,
//       api
//    );

// const cookies = new Cookies();

export const useTheme = create((set) => {
   return {
      darkMode: false,
      menuOpen: true,
      mainPadding: true,
      setDarkMode: (prev) => {
         localStorage.setItem('theme_asset', JSON.stringify(getThemeSettings(prev?.darkMode)))
         localStorage.setItem('dark', prev?.darkMode)
         return set(prev)
      },
      setMenuOpen: (prev) => {
         localStorage.setItem('menuOpen', prev.menuOpen)
         return set(prev)
      },
      setMainPadding: (prev) => set({ mainPadding: prev }),
   }
})

export const useAuth = create((set) => {
   const cookies = new Cookies()
   return {
      isAuthenticated: false,
      user: null,
      isLoading: true,
      setAuth: (prev) => {
         return set(prev)
      },
      setInitial: () => {
         cookies.remove('cUrl')
         cookies.remove('jwt')
         cookies.remove('webid')
         cookies.remove('defaultLang')
         return set({ isAuthenticated: false, user: null, isLoading: false })
      },
   }
})

export const useFrame = create((set) => {
   return {
      isFrame: false,
      setFrame: (prev) => {
         return set({ isFrame: prev.isFrame })
      },
   }
})

export const useDateForDashboard = create((set) => {
   return {
      dates: {
         start: '',
         end: '',
         preset: '',
         month: '',
      },
      setDates: (prev) => {
         return set({ dates: prev })
      },
   }
})

export const addToCart = create((set) => {
   return {
      products: [],
      setProducts: (state) => {
         set((prev) => {
            localStorage.setItem('products_order', JSON.stringify([...prev.products, state]))
            // localStorage.setItem('ordered_date', JSON.stringify(new Date()))
            localStorage.setItem('storid', getWebId())
            return { products: [...prev.products, state] }
         })
      },
      setMassProducts: (state) => {
         if (state.length === 0) {
            localStorage.removeItem('products_order')
            // localStorage.removeItem('ordered_date')
            localStorage.removeItem('storid')
         } else {
            localStorage.setItem('products_order', JSON.stringify(state))
            // localStorage.setItem('ordered_date', JSON.stringify(new Date()))
            localStorage.setItem('storid', getWebId())
         }
         set({ products: state })
      },
   }
})

// export const useDefaultConfig = create((set) => {
//    return {
//       orderConfig: { data: null, isCreated: false },
//       setOrderConfig: (prev) => {
//          return set({ orderConfig: prev });
//       },
//    };
// });

export const useWarning = create((set) => {
   return {
      warnAssets: [
         {
            isActive: false,
            label: 'Үнийн тохиргоо хийгээгүй тохиолдолд захиалга авах боломжгүй. Тохиргоог эхлээд хийх шаардлагатай, ',
            btntext: 'Тохиргоо',
            // path: 'settings/orderconfig',
            type: 'warn', // error, recommend, required
            key: 'orderconfig',
            group: 'settings',
         },
         {
            isActive: false,
            label: 'Төлбөрийн тохиргоо хийгдээгүй байна',
            btntext: 'Төлбөрийн тохиргоо',
            // path: 'settings/orderconfig',
            type: 'warn', // error, recommend, required
            key: 'payment',
            group: 'settings',
         },
      ],
      setWarnAssets: (state) => {
         return set((prev) => ({ warnAssets: prev?.warnAssets?.map((item) => (item.key === state.key ? { ...item, isActive: state.isActive } : item)) ?? [] }))
      },
   }
})

export const setDate = () => {
   var d = new Date()
   d.setTime(d.getTime() + 4 * 24 * 60 * 60 * 1000) // 4 day
   return d
}

export const useOrderNotify = create((set) => {
   // const orderSound = localStorage.getItem('orderSoundOn')
   return {
      isConnected: false,
      // oneTimeSignal: false,
      // orderSoundOn: orderSound !== 'false',
      orderInfo: [],
      activeUserCount: 1,
      // orderAudio:new Audio(`/voice/new.mp3`),
      setOrderList: (state) => {
         return set((prev) => ({ ...prev, orderInfo: [...prev.orderInfo, state] }))
      },
      setOrder: (state) => {
         // if (typeof state['orderSoundOn'] !== 'undefined') {
         //    localStorage.setItem('orderSoundOn', !!state.orderSoundOn)
         // }
         return set((prev) => ({ ...prev, ...state }))
      },
   }
})
