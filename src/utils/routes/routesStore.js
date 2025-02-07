import React from 'react'
// import { qKey } from "utils/config/queryKeys";
import { permissionKey } from 'components/PermissionWrapper'
import { PiTranslateLight, PiUserSwitchLight, PiUserCirclePlusLight, PiUserCircleGearLight } from 'react-icons/pi'
import { Media, Settings, Storage, Form, Dashboard, PaymentIcon, Shipping, Storefront, TimeOrder, Notif, EditNotif, MarkChat, Flow, Monitoring, Trip as TripIcon } from 'components/svgs/menu' // Monitoring
const DashboardComp = React.lazy(() => import('pages/storefront/dashboard'))
const PageAnalytic = React.lazy(() => import('pages/storefront/analytics/page'))
const CityAnalytic = React.lazy(() => import('pages/storefront/analytics/city'))
const VisitTimeAnalytic = React.lazy(() => import('pages/storefront/analytics/visittime'))
const DevicesAnalytic = React.lazy(() => import('pages/storefront/analytics/devices'))
// const UserFlowAnaltytic = React.lazy(() => import('pages/storefront/analytics/userflow'))
const Pages = React.lazy(() => import('pages/storefront/pages/Index'))
const WebMainAction = React.lazy(() => import('pages/storefront/websettings/MainAction'))
// const CollectionType = React.lazy(() => import("pages/storefront/content/collectiontype/index")); //ct ustgagdsan
const FormType = React.lazy(() => import('pages/storefront/form/formtype'))
const FormData = React.lazy(() => import('pages/storefront/form/formdata'))
const MediaLibrary = React.lazy(() => import('pages/storefront/MediaLibrary'))
const Users = React.lazy(() => import('pages/storefront/adminusers/index'))
const Websettings = React.lazy(() => import('pages/storefront/websettings/Index'))
const RolesPage = React.lazy(() => import('pages/storefront/roles/index'))
// const MainSettings = React.lazy(() => import("pages/storefront/mainsettings/Index"));
const HandleContent = React.lazy(() => import('pages/storefront/content/collectiondata/CDAction'))
// const InApp = React.lazy(() => import('pages/storefront/inapp/Index')); // ashiglaltand oroh ued ni nem *********
const ContentRoute = React.lazy(() => import('utils/routes/components/ContentRoutes'))
const Content = React.lazy(() => import('pages/storefront/content'))
const FormRoutes = React.lazy(() => import('utils/routes/components/FormRoutes'))
const DynamicForms = React.lazy(() => import('pages/storefront/form'))
const Translate = React.lazy(() => import('pages/storefront/translate'))
const TranslateDetail = React.lazy(() => import('pages/storefront/translate/detailhome/Detailpage'))
const Products = React.lazy(() => import('pages/storefront/products'))
const ProductAction = React.lazy(() => import('pages/storefront/products/ProductAction'))
const Collections = React.lazy(() => import('pages/storefront/products/collections'))
const CollectionsAction = React.lazy(() => import('pages/storefront/products/collections/Action'))
const Branches = React.lazy(() => import('pages/storefront/timeservice/branch'))
const BranchAction = React.lazy(() => import('pages/storefront/timeservice/branch/Action'))
const Staff = React.lazy(() => import('pages/storefront/timeservice/staff'))
const BookingCategory = React.lazy(() => import('pages/storefront/timeservice/category'))
const StaffAction = React.lazy(() => import('pages/storefront/timeservice/staff/Action'))
const Service = React.lazy(() => import('pages/storefront/timeservice/service'))
const ServiceAction = React.lazy(() => import('pages/storefront/timeservice/service/Action'))
const Calendar = React.lazy(() => import('pages/storefront/timeservice/calendar'))
const OrderList = React.lazy(() => import('pages/storefront/timeservice/order'))
const OrderAction = React.lazy(() => import('pages/storefront/timeservice/order/Action'))
const Slot = React.lazy(() => import('pages/storefront/timeservice/slot'))
const SlotAction = React.lazy(() => import('pages/storefront/timeservice/slot/Action'))
const Category = React.lazy(() => import('pages/storefront/products/category'))
const Discount = React.lazy(() => import('pages/storefront/products/discount'))
const DiscountAction = React.lazy(() => import('pages/storefront/products/discount/Action'))
const Order = React.lazy(() => import('pages/storefront/orders'))
const OrderDetail = React.lazy(() => import('pages/storefront/orders/OrderDetail'))
const OrderStatus = React.lazy(() => import('pages/storefront/orders/status/OrderStatus'))
const StatusAction = React.lazy(() => import('pages/storefront/orders/status/StatusAction'))
const StatusPath = React.lazy(() => import('pages/storefront/orders/status_path/StatusPathPage'))
const MainConfig = React.lazy(() => import('pages/storefront/orders/MainConfig'))
const Brand = React.lazy(() => import('pages/storefront/products/brand'))
const StoreUser = React.lazy(() => import('pages/storefront/storeuser'))
const StoreUserSetting = React.lazy(() => import('pages/storefront/storeuser/SettingPage'))
const Payment = React.lazy(() => import('pages/storefront/payment'))
const Inventory = React.lazy(() => import('pages/storefront/products/inventory'))
const SettingsPage = React.lazy(() => import('pages/storefront/settings'))
const Notification = React.lazy(() => import('pages/storefront/notification/config'))
const OrderNotification = React.lazy(() => import('pages/storefront/notification/timeservicenotif'))
const Template = React.lazy(() => import('pages/storefront/notification/template'))
const TestNotif = React.lazy(() => import('pages/storefront/notification/test'))
const Property = React.lazy(() => import('pages/storefront/hotel/property'))
const PropertyAction = React.lazy(() => import('pages/storefront/hotel/property/Action'))
const RoomType = React.lazy(() => import('pages/storefront/hotel/roomtype'))
const RoomTypeEdit = React.lazy(() => import('pages/storefront/hotel/roomtype/Edit'))
const RatePlan = React.lazy(() => import('pages/storefront/hotel/ratePlan'))
const RoomDescription = React.lazy(() => import('pages/storefront/hotel/roomtype/components/RoomDescription'))
const HotelService = React.lazy(() => import('pages/storefront/hotel/service'))
const HotelServiceAction = React.lazy(() => import('pages/storefront/hotel/service/Action'))
const OrderReservation = React.lazy(() => import('pages/storefront/hotel/order'))
const OrderCalendar = React.lazy(() => import('pages/storefront/hotel/orderCalendar'))
const Trip = React.lazy(() => import('pages/storefront/trip'))
const TripAction = React.lazy(() => import('pages/storefront/trip/TripAction'))
const TripDestination = React.lazy(() => import('pages/storefront/trip/Destination'))
const TripDestinationAction = React.lazy(() => import('pages/storefront/trip/Destination/Action'))
const TripSchedule = React.lazy(() => import('pages/storefront/trip/Schedule'))
const TripScheduleAction = React.lazy(() => import('pages/storefront/trip/Schedule/Action'))
const TripCategory = React.lazy(() => import('pages/storefront/trip/Category'))
const TripCategoryAction = React.lazy(() => import('pages/storefront/trip/Category/Action'))
const TripOrder = React.lazy(() => import('pages/storefront/trip/Order'))
const TripOrderAction = React.lazy(() => import('pages/storefront/trip/Order/Action'))
const Loyalty = React.lazy(() => import('pages/storefront/loyalty'))
const LoyaltyAction = React.lazy(() => import('pages/storefront/loyalty/ActionPage'))

const Coupon = React.lazy(() => import('pages/storefront/coupon'))
const CouponAction = React.lazy(() => import('pages/storefront/coupon/couponAction'))

const group = { admin: 'Админ', website: 'Вебсайт', storefront: 'Дэлгүүр', notification: 'Мэдэгдэл' }

const SegmentHome = React.lazy(() => import('pages/storefront/storeuser/segment'))
const SegmentAction = React.lazy(() => import('pages/storefront/storeuser/segment/Action'))

const Membership = React.lazy(() => import('pages/storefront/membership'))
const MembershipAction = React.lazy(() => import('pages/storefront/membership/Action'))

const mainRoutes = [
   {
      // name: 'Хянах самбар',
      name: 'Веб сайт',
      path: 'dashboard',
      icon: Dashboard,
      Component: DashboardComp,
      subMenu: [
         { name: 'Хянах самбар', path: '', Component: DashboardComp },
         { name: 'Веб сайт', path: 'website', Component: WebMainAction },
         { name: 'Хуудас удирдах', path: 'webpages', Component: Pages },
         // { name: 'Коллекц', path: 'hehe', Component: Collections },
      ],
   },
   {
      name: 'Аналитик',
      path: 'analytics',
      icon: Monitoring,
      Component: PageAnalytic,
      subMenu: [
         { name: 'Хуудас', path: '', Component: PageAnalytic },
         { name: 'Төхөөрөмж', path: 'devices', Component: DevicesAnalytic },
         { name: 'Байршил', path: 'city', Component: CityAnalytic },
         { name: 'Зочилсон цаг', path: 'visittime', Component: VisitTimeAnalytic },
         // { name: 'Хэрэглэгчийн урсгал', path: 'userflow', Component: UserFlowAnaltytic },
      ],
   },
   {
      name: 'Хэрэглэгч, Маркетинг',
      path: 'customers',
      icon: Monitoring,
      subMenu: [
         // { name: 'Веб сайт', path: '', Component: WebMainAction },
         { name: 'Нийт хэрэглэгчид', path: '', Component: StoreUser },
         { name: 'Сегмент', path: 'segment', Component: SegmentHome },
         { name: 'Гишүүнчлэл', path: 'membership', Component: Membership },
         { name: '#', path: 'membership/:typeid', Component: MembershipAction },
         { name: '#', path: 'segment/:typeid', Component: SegmentAction },
         { name: 'Лояалти хөтөлбөр', path: 'loyalty', Component: Loyalty },
         { name: '#', path: 'loyalty/:typeid', Component: LoyaltyAction },

         { name: 'Купон', path: 'coupon', Component: Coupon },
         { name: '#', path: 'coupon/:typeid', Component: CouponAction },
         // { name: 'Мэдэгдэл илгээх', path: 'inapp', Component: InApp },
      ],
   },
   {
      name: 'Дэлгүүр',
      path: 'products',
      icon: Storefront,
      //  subHide:true,
      subMenu: [
         { name: 'Бүтээгдэхүүн', path: '', Component: Products },
         { name: '#', path: ':typeid', Component: ProductAction },
         { name: 'Үлдэгдэл удирдах', path: 'inventory', Component: Inventory },
         { name: 'Brand', path: 'brand', Component: Brand },
         { name: 'Ангилал', path: 'category', Component: Category },
         { name: 'Коллекц', path: 'collections', Component: Collections },
         { name: '#', path: 'collections/:collectid', Component: CollectionsAction },
         { name: 'Хөнгөлөлт', path: 'discount', Component: Discount },
         { name: '#', path: 'discount/:discountId', Component: DiscountAction },

         { name: 'Захиалга', path: 'order', Component: Order },
         { name: '#', path: 'order/:typeid', Component: OrderDetail },
      ],
   },
   // {
   //    name: 'Захиалга',
   //    path: 'order',
   //    icon: Shipping,
   //    Component: Order,
   //    protectedKey: permissionKey.order_read,
   //    depth: { name: '#', path: ':typeid', Component: OrderDetail },
   // },
   {
      name: 'Цаг захиалга',
      path: 'timeservice',
      protectedKey: permissionKey.appointment_read,
      icon: TimeOrder, // webbuilder
      subMenu: [
         { name: 'Салбар', path: '', Component: Branches },
         { name: '#', path: ':branchid', Component: BranchAction },
         { name: 'Ажилтан', path: 'staff', Component: Staff },
         { name: '#', path: 'staff/:staffid', Component: StaffAction },
         { name: 'Ангилал', path: 'category', Component: BookingCategory },
         { name: 'Үйлчилгээ', path: 'service', Component: Service },
         { name: '#', path: 'service/:serviceid', Component: ServiceAction },
         { name: 'Календарь', path: 'calendar', Component: Calendar },
         { name: 'Цагийн хуваарь', path: 'slot', Component: Slot },
         { name: '#', path: 'slot/:slotid', Component: SlotAction },
         { name: 'Захиалга', path: 'order', Component: OrderList },
         { name: '#', path: 'order/:app_number', Component: OrderAction },
      ],
   },
   {
      name: 'Буудал',
      path: 'reservation',
      icon: TimeOrder, // webbuilder
      protectedKey: permissionKey.reservation_read,
      subMenu: [
         { name: 'Үл хөдлөх', path: '', Component: Property },
         { name: '#', path: ':propertyId', Component: PropertyAction },
         { name: 'Өрөөний төрөл', path: 'roomType', Component: RoomType },
         { name: '#', path: 'roomType/:roomTypeId', Component: RoomTypeEdit },
         { name: '#', path: 'roomType/:roomTypeId/ratePlan', Component: RatePlan },
         { name: '#', path: 'roomType/:roomTypeId/roomDesc', Component: RoomDescription },
         { name: 'Үйлчилгээ', path: 'service', Component: HotelService },
         { name: '#', path: 'service/:serviceId', Component: HotelServiceAction },
         { name: 'Захиалга', path: 'order', Component: OrderReservation },
         { name: 'Календарь (захиалга)', path: 'orderCalendar', Component: OrderCalendar },
      ],
   },
   {
      name: 'Аялал',
      path: 'trip',
      icon: TripIcon, // webbuilder
      protectedKey: permissionKey.trip_read,
      subMenu: [
         { name: 'Аялал', path: '', Component: Trip },
         { name: '#', path: ':tripId', Component: TripAction },
         { name: 'Аялалын хуваарь', path: 'schedule', Component: TripSchedule },
         { name: '#', path: 'schedule/:scheduleId', Component: TripScheduleAction },
         { name: 'Аялалын ангилал', path: 'category', Component: TripCategory },
         { name: '#', path: 'category/:categoryId', Component: TripCategoryAction },
         { name: 'Аялалын очих газар', path: 'destination', Component: TripDestination },
         { name: '#', path: 'destination/:destinationId', Component: TripDestinationAction },
         { name: 'Захиалга', path: 'order', Component: TripOrder },
         { name: '#', path: 'order/:orderId', Component: TripOrderAction },
      ],
   },
   { name: 'Контент удирдах', path: 'content/*', icon: Storage, Component: ContentRoute },
   { name: 'Форм удирдах', path: 'form/*', icon: Form, Component: FormRoutes },
   { name: 'Media Library', path: 'media', icon: Media, Component: MediaLibrary },
   {
      name: 'Тохиргоо',
      path: 'settings',
      icon: Settings,
      // Component: SettingsPage,
      chainHead: true,
      hideSub: true,
      subMenu: [
         { name: 'Тохиргоо', path: '', Component: SettingsPage, hideSub: true },
         {
            name: 'Админ эрх',
            protectedKey: permissionKey.read_role,
            path: 'roles',
            Component: RolesPage,
            description: 'Админ хэрэглэгчийн эрхийн тохиргоог нэмэх, засварлах',
            icon: <PiUserCircleGearLight />,
            group: group.admin,
         },
         {
            name: 'Админ хэрэглэгч',
            protectedKey: permissionKey.read_user,
            path: 'users',
            Component: Users,
            description: 'Админ хэрэглэгчдийг нэмэх, удирдах',
            icon: <PiUserCirclePlusLight />,
            group: group.admin,
         },
         {
            name: 'Вебсайт удирдлага',
            path: 'websettings',
            Component: Websettings,
            description: 'Нэр, тайлбар, фонт, үндсэн өнгө болон өөр вебтэй холбоотой тохиргоог хийх боломжтой',
            icon: <Dashboard />,
            group: group.website,
         },
         {
            name: 'Хэлний сонголт',
            path: 'translate',
            Component: Translate,
            description: 'Хэлний сонголт нэмэх ба Веб сайт дээр орчуулна оруулга',
            icon: <PiTranslateLight />,
            group: group.website,
         },
         { name: '#', path: 'translate/:translateid', Component: TranslateDetail },
         {
            name: 'Хэрэглэгчдийн тохиргоо',
            path: 'storeuser',
            Component: StoreUserSetting,
            description: 'Веб сайт болон онлайн дэлгүүр дээр бүртгүүлэх хэрэглэгчдийн удирдлага',
            icon: <PiUserSwitchLight />,
            group: group.website,
         },
         {
            name: 'Захиалгын тохиргоо',
            path: 'orderconfig',
            Component: MainConfig,
            protectedKey: permissionKey.order_config,
            description: 'Захиалгын үндсэн тохиргоог хийх. Хүргэлтийн үнэ гэх мэт',
            icon: <Settings />,
            group: group.storefront,
         },
         {
            name: 'Захиалгын дамжлага',
            path: 'statuspath',
            protectedKey: permissionKey.order_status,
            Component: StatusPath,
            description: 'Бүх төрлийн төлөв болон захиалгын дамжлагыг удирдах',
            icon: <Flow />,
            group: group.storefront,
         },
         { name: '#', path: 'status/:statuskey', Component: StatusAction },
         {
            name: 'Төлөвийн жагсаалт',
            path: 'status',
            protectedKey: permissionKey.order_status,
            Component: OrderStatus,
            description: 'Захиалгын бүх төрөлийн жагсаалтыг удирдах боломжтой',
            icon: <Shipping />,
            group: group.storefront,
         },
         {
            name: 'Төлбөрийн тохиргоо',
            path: 'payment',
            protectedKey: permissionKey.payment_credential,
            icon: <PaymentIcon />,
            description: 'Дэлгүүр дээр бүх төрлийн боломжит төлбөрийн холболтыг тохируулах',
            Component: Payment,
            group: group.storefront,
         },
         // notification_config
         {
            name: 'Мэдэгдлийн тохиргоо',
            path: 'notifconfig',
            protectedKey: permissionKey.notification_config,
            icon: <Notif />,
            description: 'Е-мэйл болон Мессеж  - тохиргоог тохируулах',
            Component: Notification,
            group: group.notification,
         },
         {
            name: 'Мэдэгдлийн загвар',
            path: 'notiftemplate',
            protectedKey: permissionKey.notification_config,
            icon: <EditNotif />,
            description: 'Мессеж болон Е-мэйл - загвар нэмэх болон хасах',
            Component: Template,
            group: group.notification,
         },
         {
            name: 'Цаг захиалга мэдэгдэл',
            path: 'timeservicenotif',
            protectedKey: permissionKey.notification_config,
            icon: <Notif />,
            description: 'Мессеж хүлээн авах дугаар тохируулах цаг захиалга дээр',
            Component: OrderNotification,
            group: group.notification,
         },
         {
            name: 'Мэдэгдэл шалгах',
            path: 'notiftest',
            protectedKey: permissionKey.notification_config,
            icon: <MarkChat />,
            description: 'Мессеж болон Е-мэйл - асуудалгүй ажиллаж байгаа эсэхийг шалгах',
            Component: TestNotif,
            group: group.notification,
         },
         // { name: 'Үндсэн тохиргоо', path: 'mainsettings', Component:MainSettings },
      ],
   },
]

export default mainRoutes

const CollectionData = React.lazy(() => import('pages/storefront/content/ContentAction'))

export const content = [
   { name: 'Контент', path: '', Component: Content },
   {
      name: 'Контент бэлдэх',
      path: 'collectiondata',
      // key:qKey.ct,
      subMenu: [
         { name: '#', path: ':typeid', Component: CollectionData },
         { name: '#', path: ':typeid/:handle', Component: HandleContent },
      ],
   },
]

export const forms = [
   { name: 'Форм', path: '', Component: DynamicForms },
   {
      name: 'Форм удирдах',
      path: 'formtype',
      icon: Form,
      // key:qKey.ft,
      subMenu: [{ name: '#', path: ':typeid', Component: FormType }],
   },
   {
      name: 'Форм дата',
      path: 'formdata',
      // key:qKey.ft,
      subMenu: [{ name: '#', path: ':typeid', Component: FormData }],
   },
]

// const generatedMenu = [...mainRoutes].map((item) => ({
//    menu_key: item.path,
//    name: item.name,
//    subMenu: item.subMenu?.filter((el) => el.name !== '#')?.map((el) => ({ name: el.name, menu_key: el.path ? el.path : item.path, parent_key: item.path })),
// }))

// console.log(generatedMenu, '------------------>generatedMenu')
