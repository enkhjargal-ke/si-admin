import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import messageAlert from 'utils/MessageAlert';
import Header from 'components/layouts/Header';
import { WrapperBox } from 'utils/elements/Styles';
import { qKey } from 'utils/config/queryKeys';
import { BsDatabaseUp } from 'react-icons/bs';
import { useQuery, useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { useGetCT } from 'utils/hooks/useQueries';
import CD, { _blank, addType } from 'pages/storefront/content/components/assets/CD';
import { saveType } from 'utils/config/enums';
import { useForm } from 'react-hook-form';
import Status from './Status';

//** 1. state changes sonsdogoo boliul, 2. 1egneend oruul, 3. medeelel hadgalaad neeltteigeer ni butsdag bol

const CDAction = () => {
   const navigate = useNavigate();
   const { handle, typeid } = useParams();
   const isNew = handle === 'new';
   const [seo, setSeo] = useState({ title: null, description: null, media: null });
   // const [ fxHead, setFxHead ] = useState(false)
   const {
      register,
      watch,
      formState: { errors },
      setValue,
      reset,
   } = useForm();

   const state = watch();

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            // headerBody: { lang: getDefaultLang() },
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/${!isNew ? `updateCd` : `createCd`}`,
            body: body,
            method: !isNew ? 'put' : 'post',
         }),
   });

   const { data, isFetched } = useGetCT({ qId: typeid });

   const {
      data: collectiondata,
      isRefetching,
      isSuccess,
      refetch,
   } = useQuery({
      queryKey: [qKey.cd, handle],
      enabled: !isNew && isFetched,
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/cd/getCd`,
            method: 'post',
            body: { _id: handle },
         }),
   });

   useEffect(() => {
      const final = data?._source?.fields?.reduce((a, v) => ({ ...a, [v.key]: CD[v.type]?.defaultValue }), {});
      if (isNew) return reset(final);
      let seoObj = collectiondata?._source?.seo;

      if (seoObj) {
         Object.keys(seoObj).forEach((item) => (seoObj[item] === '' || !seoObj[item] ? delete seoObj[item] : item));
         setSeo((prev) => ({ ...prev, ...seoObj }));
      }
      let object = final;
      collectiondata?._source?.data
         ?.filter((items) => !!Object.keys(final).find((item) => item === items.key))
         ?.forEach((el) => {
            if(el.type === "array_media"){
               object[el.key] = el.value[el.type]?.map(item=>item.url)
            }else{
               object[el.key] = el.value[el.type]
            }
         });
      reset(object);
   }, [isSuccess]);

   const clickHandle = ({ _status }) => {
      let bodyData = Object.keys(state)
         .map((item) => addType(data, item, state))
         .filter((item) => !_blank.includes(item.value[item.type]));
      // .filter((item) => item !== '__default')
      // .filter((item) => filterArr(item)) // rich text only image deer ajillahgui baisan

      if (bodyData?.length > 0) {
         // useLoading(true);
         let body = { ctId: typeid, status: _status ?? saveType.published, data: bodyData, seo: seo }; // when create
         if (!isNew) {
            // when update
            body = { _id: collectiondata?._id, status: body.status, cd: body };
         }

         console.log(body, "================>body")

         mutate(body, {
            onSuccess: () => {
               useReFetch(qKey.cd, typeid);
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
      // update deer date update hiihgui baigaa - for 2024
      setValue(name, type === 'date' ? new Date(data) : data);
   };

   // const change = useMemo(() => changed(state, isLoading), [state, isLoading]);

   return (
      <Container>
         <Header Icon={BsDatabaseUp} btntext="Хадгалах" title={'Мэдээлэл'} style="padding:20px 0px" onClick={clickHandle} isLoading={isLoading || isRefetching} />

         <div className="parents">
            <WrapperBox padding="25px" className="wrap_box">
               {data?._source?.fields.map((el, ind) => {
                  const Find = Object.keys(CD).find((item) => item === el.type);
                  if (!Find) return null;
                  const Final = CD[Find];
                  return (
                     <React.Fragment key={ind}>
                        {el.type === 'richtext' ? (
                           <Final.Component value={state?.[el.key]} setChange={setChange} label={el.label} name={el.key} />
                        ) : (
                           <div className={`rows ${el.type==='array_media'?`full_width`:``}`}>
                              <Final.Component
                                 register={register(el.key, { required: false })}
                                 onChange={setChange}
                                 label={el.label}
                                 error={errors[el.key]}
                                 value={state[el.key] ?? ''}
                                 type={el.type}
                                 width="100%"
                                 // defaultValue={el.type === "date"  ? state[el.label]}
                              />
                           </div>
                        )}
                     </React.Fragment>
                  );
               })}
            </WrapperBox>
            <Status data={collectiondata} seo={seo} setSeo={setSeo} ct={data} clickHandle={clickHandle} isLoading={isLoading || isRefetching} />
         </div>
      </Container>
   );
};

export default CDAction;

const Container = styled.div`
   padding-bottom: 200px;
   .ant-btn-background-ghost {
      background-color: ${(props) => props.theme.lightMainColor};
   }
   .parents {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 25px;
      .wrap_box {
         grid-column: span 9 / auto;
         max-width: 100%;
         display: flex;
         flex-wrap: wrap;
         gap: 30px;
         .rows {
            width: calc(50% - 30px);
         }
         .full_width{
            width:100%;
         }
      }
   }
`;
