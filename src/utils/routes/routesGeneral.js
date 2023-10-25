import { Dashboard, Premium } from 'components/svgs/menu'

export default [
    { name: 'Сайтууд', path: '', icon: Dashboard },
    { name: 'Plan', path: 'plan', icon: Premium,
        // subMenu: [
        //     { name: '#', path: ':typeid', Component:FormType },
        // ]
    },
    // { name: 'Хэрэглэгч', path: 'profile', icon: AiOutlineUser },
]