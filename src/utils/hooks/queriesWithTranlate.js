// import request, { getDefaultLang } from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
// import { qKey } from "utils/config/queryKeys";
import { bfields } from 'utils/config/enums';
// import { useQuery } from '@tanstack/react-query';

// const convertToLang = (lang, data = undefined, names, nestName, nestFields) => {
//    if (!data) return [];
//    if (Array.isArray(data) && data?.length === 0) return;

//    function con(dataitem) {
//       names.forEach((item) => {
//          dataitem[item] = dataitem?.[item]?.[lang ?? getDefaultLang()] ?? '';
//          if (!nestName) return;
//          let nestobj = dataitem?.[nestName] ?? undefined;
//          if (!nestobj) return;
//          function childConvert(isArray) {
//             if (isArray) {
//                dataitem[nestName] = nestobj.map((item) => {
//                   let childobj = {};
//                   nestFields.forEach((nest) => {
//                      childobj[nest] = item?.[nest]?.[lang ?? getDefaultLang()] ?? '';
//                   });
//                   return { ...item, ...childobj };
//                });
//             } else {
//                nestFields.forEach((nest) => {
//                   nestobj[nest] = nestobj?.[nest]?.[lang ?? getDefaultLang()] ?? '';
//                });
//                dataitem[nestName] = nestobj;
//             }
//          }

//          if (Array.isArray(nestobj)) {
//             childConvert(true);
//          }else{
//             childConvert();
//          }
//       });

//       return dataitem;
//    }

//    if (Array.isArray(data)) {
//       return data?.map((element) => con(element)) ?? [];
//    } else {
//       return con(data);
//    }
// };


const cLang = (secLang, data = undefined, names, nestName, nestFields) => {
   if (!data) return [];
   if (Array.isArray(data) && data?.length === 0) return;

   function con(dataitem) {
      names.forEach((item) => {
         dataitem[item] = dataitem?.[bfields.tr]?.[secLang]?.[item] ?? ''
         if (!nestName) return;
         let nestobj = dataitem?.[nestName] ?? undefined;
         if (!nestobj) return;
         function childConvert(isArray) {
            if (isArray) {
               dataitem[nestName] = nestobj.map((item) => {
                  let childobj = {};
                  nestFields.forEach((nest) => {
                     childobj[nest] = item?.[bfields.tr]?.[secLang]?.[nest] ?? ''
                  });
                  return { ...item, ...childobj };
               });
            } else {
               nestFields.forEach((nest) => {
                  nestobj[nest] = nestobj?.[bfields.tr]?.[secLang]?.[nest] ?? ''
               });
               dataitem[nestName] = nestobj;
            }
         }

         if (Array.isArray(nestobj)) {
            childConvert(true);
         }else{
            childConvert();
         }
      });

      return dataitem;
   }

   if (Array.isArray(data)) {
      return data?.map((element) => con(element)) ?? [];
   } else {
      return con(data);
   }
};


const ftConvert = (lang, resdata) => {
   return {
      ...cLang(lang, structuredClone(resdata), ['title', 'description'] ),
      fields: cLang(lang, structuredClone(resdata.fields), ['label'], 'choice', ['label'] ),
   };
};

export const converts = {
   // [qKey.pages]: (resdata, lang) => convertToLang(lang, structuredClone(resdata), ['name', 'seoTitle', 'seoDescription', 'seoMedia']),
   [qKey.ft]: (resdata, lang) => {
      // console.log(ftConvert(lang, resdata))
      return ftConvert(lang, resdata)
   },
};

// export const getData = ({ qKey, lang = null }) => {
//    if (qKey === qKey?.pages) {
//       const { data = [], ...props } = useQuery({ queryKey: [qKey.pages], queryFn: () => request({ url: `page`, lang: lang }) });
//       return { ...props, data: converts[qKey.pages](data) };
//       // const {  data = [], ...props } = useQuery({ queryKey: ['pages'], queryFn: () => request({ url: `page`, lang:lang }) });
//       // return { ...props, data: convertToLang(lang, structuredClone(data), ['name'], 'seo', ['title', 'description', 'media']) };
//    }

//    if (!qKey) return {};
// };


