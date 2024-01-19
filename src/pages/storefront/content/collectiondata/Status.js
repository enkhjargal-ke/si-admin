import React, { useMemo, useEffect } from 'react';
import styled from 'styled-components';
import { ctypes as cts } from 'utils/config/enums';
import { saveType } from 'utils/config/enums';
import { SelectInput, Checkbox } from 'components/custom';

// type davhtsaj bolohgui
const seoSetup = {
   title: {
      title: 'Гарчиг',
      types: [cts.text, cts.richtext],
   },
   description: {
      title: 'Тайлбар',
      types: [cts.richtext, cts.float, cts.date, cts.text],
   },
   media: {
      title: 'Зураг',
      types: [cts.media],
   },
}

// const initialSeo = Object.keys(seoSetup).reduce((a,v)=>({ ...a, [v]:'' }), {})

const Status = ({ data, seo, setSeo, ct, clickHandle, isLoading }) => {
   // const loc = useLocation();
   // const navigate = useNavigate();

   // const pushModel = () => {
   //    navigate(loc.pathname.replace(`/${handle}`, '').replace('collectiondata', 'collectiontype'));
   // };

   const SetupSeo = useMemo(() => {
      let newobject = {};
      Object.keys(seoSetup).forEach((item) => {
         let localarr = [];
         ct?._source?.fields?.forEach((ctitem) => {
            if (seoSetup[item].types.includes(ctitem.type)) {
               localarr.push(ctitem);
            }
         });
         //daraa collection collcectionData - oruulj ireed set leh
         newobject[item] = { ...seoSetup[item], options: localarr, value: localarr?.at(0)?.key };
      });
      return newobject;
   }, [ct?._id]);

   useEffect(() => {
      let setState = {};
      Object.keys(SetupSeo).forEach((item) => (setState[item] = SetupSeo[item].value));
      setSeo(setState);
   }, [SetupSeo]);

   const onChange = (name, value) => {
      setSeo((prev) => ({ ...prev, [name]: value }));
   };

   // console.log(data?._source?.status === saveType.published)
   // clickHandle({ _status: collectiondata?._source?.status === saveType.draft ? saveType.published : saveType.draft })

   return (
      <Container>
         <div className="contents">
            <div className="general_info">
               <div className="section">
                  <Checkbox
                     isLoading={isLoading}
                     onChange={(check) => clickHandle({ _status: check ? saveType.published : saveType.draft })}
                     checked={data?._source?.status === saveType.published}
                     label="Нээлттэй"
                     tooltip={data?._source?.status === saveType.published ? null : 'Зөвхөн нээлттэй үед мэдээлэл харагдана'}
                  />
               </div>
            </div>

            <div className="general_info">
               <div className="title">Мэдээлэл</div>
               <div className="section">
                  <div className="info">
                     <span className="field">Оруулсан</span>
                     <span className="value">{data?._source?.createdAt?.slice(0, 10) ?? 'Одоо'}</span>
                  </div>
                  <div className="info">
                     <span className="field">Засварласан</span>
                     <span className="value">{data?._source?.updatedAt?.slice(0, 10) ?? 'Одоо'}</span>
                  </div>
               </div>
            </div>

            <div className="general_info select_parent">
               <div className="title"> Google - SEO</div>
               <div className="section">
                  {Object.keys(SetupSeo)?.map((item, ind) => {
                     return (
                        <div key={ind} className="item_list">
                           <div className="field">{SetupSeo[item].title}</div>
                           <SelectInput
                              options={SetupSeo[item].options}
                              value={seo[item]}
                              onChange={(e) => onChange(item, e)}
                              onlyInp
                              selectValue="key"
                              selectLabel="label"
                              isClearable={false}
                              sizes="sm"
                           />
                        </div>
                     );
                  })}
               </div>
            </div>
         </div>
      </Container>
   );
};

export default Status;

const Container = styled.div`
   grid-column: span 3 / auto;
   .ant-select {
      width: 100%;
      .ant-select-selector {
         font-size: 12px;
      }
   }
   max-width: 100%;
   .contents {
      display: flex;
      flex-direction: column;
      gap: 25px;
      position: sticky;
      top: 25px;
      .select_parent {
         .item_list {
            padding-bottom: 16px;
            display: grid;
            align-items: center;
            grid-template-columns: 40% 1fr;
            grid-gap: 10px;
         }
      }
      .general_info {
         background-color: ${(props) => props.theme.boxBackground};
         padding: 20px 0px;
         border-radius: 5px;
         .section {
            padding: 0px 16px;
         }
         .info {
            padding-bottom: 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: ${(props) => props.theme.lightTextColor};
            .field {
               color: ${(props) => props.theme.textColor};
               font-weight: ${(props) => props.theme.fontSemiBold};
            }
         }
         .title {
            text-transform: uppercase;
            font-size: 11px;
            font-weight: ${(props) => props.theme.fontBold};
            color: ${(props) => props.theme.lightTextColor};
            margin-bottom: 16px;
            padding: 0px 16px 16px 16px;
            border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         }
      }
      .edit_model {
         background-color: ${(props) => props.theme.lightMainColor};
         padding: 9px 16px;
         border-radius: 5px;
         border: 1px solid ${(props) => props.theme.sectionBorderColor};
         color: ${(props) => props.theme.mainColor};
         font-size: 12.3px;
         font-weight: ${(props) => props.theme.fontBold};
         width: 100%;
         display: flex;
         align-items: center;
         gap: 12px;
         cursor: pointer;
         svg {
            font-size: 18.5px;
            color: ${(props) => props.theme.mainColor};
         }
         &:hover {
            background-color: ${(props) => props.theme.boxBackground};
         }
      }
   }
`;
