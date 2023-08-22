import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import messageAlert from 'miscs/MessageAlert';
// import { useLoad } from 'contexts/theme';
// import { usePrompt } from 'miscs/useBlocker';
import { WrapperBox, HeadTitle } from 'miscs/elements/Styles';
import { MdOutlineKeyboardBackspace } from 'react-icons/md';
import { BsDatabaseUp } from 'react-icons/bs';
import { useQuery, useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'miscs/request';
import { HiCheck, HiOutlineLockClosed } from 'react-icons/hi';
import CD, { HtmlToText } from 'pages/storefront/CollectionType/components/assets/CD';
import Button from 'components/library/Button';
import { saveType, saveTypeAsset } from 'miscs/enums';
import { useForm } from 'react-hook-form';
import Status from './Status';


//** 1. state changes sonsdogoo boliul, 2. 1egneend oruul, 3. medeelel hadgalaad neeltteigeer ni butsdag bol

const _blank = ['', null, 'null', undefined, 'undefined', false];

const addType = (data, field, state, seo) => {
   let obj = {};
   const found = data?._source?.fields?.find((item) => item.key === field);
   if (found?.type === 'richtext') {
      obj['text'] = HtmlToText(state[field]);
   }
   if(found?.type === 'float'){
      obj['text'] = state[field]?.toString()
   }
   Object.keys(seo).forEach(item=>{
      if(found.key === seo[item].value){
         obj['seo'] = item
      }
   })
   // if(found.key === )
   return { ...found, value: { [found?.type]: state[field], ...obj } };
};

const filterArr = (item) => {
   if (item.type !== 'richtext') return item;
   if (HtmlToText(item.value[item.type]) !== null) {
      return item;
   } else {
      return null;
   }
};

// const changed = (defaults, load) => {
//    if (load) return false;
//    if (!defaults.__default) return false;
//    if (JSON.stringify({ ...defaults.__default, __default: defaults.__default }) === JSON.stringify(defaults)) {
//       return false;
//    } else {
//       return true;
//    }
// };

const HandleContent = () => {
   const navigate = useNavigate();
   // const [ seo, setSeo ] = useState({ title:'', description:'', image:'' })
   const [ seo, setSeo ] = useState({})
   // const { useLoading } = useLoad();
   const { handle, typeid } = useParams();
   const { register, watch, formState: { errors }, setValue, reset } = useForm();
   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/${handle !== 'create' ? `updateCd` : `createCd`}`,
            body: body,
            method: handle !== 'create' ? 'put' : 'post',
            restype: 'elastic',
         }),
   });

   const { data, isFetched } = useQuery({
      queryKey: ['collection', typeid],
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/ct/getCt`,
            method: 'post',
            body: { _id: typeid },
            restype: 'elastic',
         }),
   });

   const {
      data: collectiondata,
      isRefetching,
      refetch
   } = useQuery({
      queryKey: ['collectiondata', handle],
      enabled: handle !== 'create' && isFetched,
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/cd/getCd`,
            method: 'post',
            body: { _id: handle },
            restype: 'elastic',
         }),
      onSuccess: (res) => {
         const final = data?._source?.fields?.reduce((a, v) => ({ ...a, [v.key]: CD[v.type]?.defaultValue }), {});
         if (handle !== 'create') {
            let object = final;
            res?._source?.data.forEach((el) => (object[el.key] = el.value[el.type]));
            reset(object);
            // reset({ ...object, __default: structuredClone(object) });
         } else {
            // reset({ ...final, __default: structuredClone(final) });
            reset(final);
         }
      },
   });

   const state = watch();

   const [ fxHead, setFxHead ] = useState(false)
   useEffect(() => {
      const scrollable = document.getElementById("scrollable")
      scrollable.addEventListener('scroll', (e) => {
         if(e.target.scrollTop > 2){
            setFxHead(true)
         }else{
            setFxHead(false)
         }
      });
   }, []);

   const clickHandle = ({ _status }) => {
      let bodyData = Object.keys(state)
         // .filter((item) => item !== '__default')
         .map((item) => addType(data, item, state, seo))
         .filter((item) => filterArr(item))
         .filter((item) => !_blank.includes(item.value[item.type]));
      if (bodyData?.length > 0) {
         // useLoading(true);
         let body = { ctId: typeid, status: _status ?? saveType.published, data: bodyData }; // when create
         if (handle !== 'create') {
            // when update
            body = { _id: collectiondata?._id, status: body.status, cd: body };
         }
         mutate(body, {
            onSuccess: () => {
               useReFetch('collectiondata', typeid);
               useReFetch('cdcategory', typeid);
               // navigate(-1)
               // navigate(`/webspaces/${storeid}/collectiondata/${typeid}/${res._id}`);
               if (_status) {
                  refetch();
               } else {
                  navigate(-1);
               }
            },
            // onSettled: () => useLoading(false),
         });
      } else {
         messageAlert('Мэдээлэл оруулаагүй байна', 'error');
      }
   };

   const setChange = (name, data, type) => {
      setValue(name, type === 'date' ? data?.$d : data);
   };

   // const change = useMemo(() => changed(state, isLoading), [state, isLoading]);
   // usePrompt(null, change);
   // boolean true yvuulsan ch tsaanaa huleej avahgui baigaa
   // const obj = {
   //    value: {text: '', seo: 'title'}
   // }

   return (
      <Container>
         <FixedHead fixed={fxHead}>
            <div onClick={() => navigate(-1)} className="back_head">
               <MdOutlineKeyboardBackspace /> Буцах
            </div>

            <HeadTitle className='main_head'>
               <div className="text">Мэдээлэл</div>
               <div className="addition">
                  
                  {collectiondata?._source && (
                     <Button
                        icon={collectiondata?._source?.status === saveType.draft ? <HiOutlineLockClosed />  : <HiCheck /> }
                        onClick={() =>
                           clickHandle({ _status: collectiondata?._source?.status === saveType.draft ? saveType.published : saveType.draft })
                        }
                        style={
                           collectiondata?._source?.status === saveType.draft ? {} 
                           :{color:`#328048`, borderColor:`#c6f0c2`, backgroundColor:`#eafbe8`}
                        }
                        loading={isLoading}
                        ghost
                     >
                        {saveTypeAsset?.[collectiondata?._source?.status]?.statusText}
                     </Button>
                  )}

                  <Button icon={<BsDatabaseUp />} loading={isLoading || isRefetching} onClick={clickHandle}>
                     Хадгалах
                  </Button>
                  {/* disabled={!change} */}
               </div>
            </HeadTitle>
         </FixedHead>
        
         
         <div className="parents">
            <WrapperBox padding="25px" className="wrap_box">
               {data?._source?.fields.map((el, ind) => {
                  const Find = Object.keys(CD).find((item) => item === el.type);
                  if (!Find) return null;
                  const Final = CD[Find];
                  return (
                     <React.Fragment key={ind}>
                        {el.type === 'richtext' ? (
                           <Final.Component
                              value={state?.[el.key]}
                              setChange={setChange}
                              label={el.label}
                              name={el.key}
                           />
                        ) : (
                           <div className="rows">
                              <Final.Component
                                 register={register(el.key, { required: false })}
                                 onChange={setChange}
                                 label={el.label}
                                 error={errors[el.key]}
                                 value={state[el.key]}
                                 type={el.type}
                                 // defaultValue={el.type === "date"  ? state[el.label]}
                              />
                           </div>
                        )}
                     </React.Fragment>
                  );
               })}
            </WrapperBox>
            <Status data={collectiondata} handle={handle} seo={seo} setSeo={setSeo} ct={data} create={handle === 'create'} />
         </div>
      </Container>
   );
};

export default HandleContent;

const FixedHead = styled.div`
   transition:all 0.3s ease;
   ${props=>props.fixed?`
      display:flex;
      align-items:center;
      gap:30px;
      position:sticky;
      top:2px;
      z-index:100;
      background-color:${props.theme.boxBackground};
      box-shadow: 0 2px 12px -4px ${props.theme.lightTextColor};
      padding:12px 20px;
      border-radius:8px;
      .back_head{
         padding-top:0 !important;
      }
      .main_head{
         padding:0px;
         width:100%;
         .text {
            font-size: 1.4rem;
         }
      }
   `:``}
`

const Container = styled.div`
   margin-bottom: 500px;
   .ant-btn-background-ghost {
      background-color: ${(props) => props.theme.lightMainColor};
   }
   .parents{
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 16px;
      .wrap_box {
         grid-column: span 9 / auto;
         max-width: 100%;
         display: flex;
         flex-wrap: wrap;
         gap: 25px;
         .rows {
            // width: calc(50% - 25px);
            width: 50%;
            .ant-select{
               width:100% !important;
            }
           
         }
      }
   }
   
   .back_head {
      padding-top: 15px;
      display: flex;
      align-items: center;
      gap: 10px;
      color: ${(props) => props.theme.mainColor};
      cursor: pointer;
      &:hover {
         opacity: 0.8;
      }
      svg {
         font-size: 25px;
      }
      font-size: 15px;
      font-weight: 500;
   }
`;
