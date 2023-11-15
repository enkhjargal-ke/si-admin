import React from 'react';
import { Outlet, useNavigate, useParams, useLocation, useOutletContext } from 'react-router-dom';
import styled from 'styled-components';
import { Form } from 'components/svgs/menu';
import { BsArrowLeft } from 'react-icons/bs';
import ButtonComponent from 'components/library/Button';
import { useGetCT, useGetFT } from 'utils/hooks/useQueries';
import { SlArrowRight } from 'react-icons/sl';

const ContentWrapper = ({ assets }) => {
   const { mainPath } = useOutletContext()
   const { pathname } = useLocation()
   const isForm = assets.mainUrl === 'form'
   const { storeid, typeid, handle } = useParams();
   const navigate = useNavigate();
   const { data = {} } = isForm ? useGetFT({ qId: typeid }) : useGetCT({ qId: typeid });

   // const query = useQuery({
   //    enabled:coretypes.ft === data.path && typeid !== 'new',
   //    queryKey: ['formdata_count', typeid],
   //    queryFn: () => request({ mainUrl: window.urls.mainservice, url: `/formdata/count/${typeid}` }),
   //    // onSuccess:(resdata) => setCountData(resdata),
   //    refetchOnWindowFocus:true,
   //    refetchInterval:5000, //10sec
   // })

   return (
      <StyledContent>
         <div className="route_header">
            <span onClick={() => navigate(`/${mainPath}/${storeid}/${assets.mainUrl}`)} className="item">
               {assets.title}
            </span>
            <span className="line">
               <SlArrowRight />
            </span>
            <span
               onClick={() => navigate(`/${mainPath}/${storeid}/${assets.mainUrl}/${assets.subUrl}/${typeid}`)}
               data-state={ isForm ? typeid : typeid && !handle}
               className="item"
            >
               {isForm ? data?._source?.title: data?._source?.name}
            </span>
            
            {handle ? (
               <>
                  <span className="line">
                     <SlArrowRight />
                  </span>
                  <span data-state={!!handle} className="item">
                     {assets.title} оруулах
                  </span>
               </>
            ) : null}

            {isForm && pathname.includes('formdata') ? (
               <>
                  <span className="line">
                     <SlArrowRight />
                  </span>
                  <span data-state={true} className="item">
                     Мэдээлэл харах
                  </span>
               </>
            ) : null}

            {isForm ? 
             <div className='form_menu'>
               {pathname.includes('formdata')
               ? <ButtonComponent onClick={() => navigate(`/${mainPath}/${storeid}/${assets.mainUrl}/${assets.subUrl}/${typeid}`)} type="default" className="action_item"><BsArrowLeft /> Форм удирдах</ButtonComponent>
               : <ButtonComponent onClick={() => navigate(`/${mainPath}/${storeid}/${assets.mainUrl}/formdata/${typeid}`)} type="default" className="action_item"><Form />Мэдээлэл харах</ButtonComponent>
               }
            </div> : null
            }
         </div>
         <Outlet />
      </StyledContent>
   );
};

export default ContentWrapper;

const StyledContent = styled.div`
   height: calc(100% - ${(props) => props.theme.routeHeader}px);
   .route_header {
      // padding-top: 24px;
      // padding-bottom: 20px;
      width:100%;
      height: ${(props) => props.theme.routeHeader}px;
      display: flex;
      align-items: center;
      gap: 12px;
      color: ${(props) => props.theme.lightTextColor};
      .item {
         user-select: none;
         cursor: pointer;
         font-size: ${(props) => props.theme.fs2};
         &:hover {
            color: ${(props) => props.theme.textColor};
         }
         &[data-state='true'] {
            color: ${(props) => props.theme.textColor};
            font-weight: ${(props) => props.theme.fontSemiBold};
         }
      }
      .line {
         svg {
            font-size: 10px;
         }
      }
      .form_menu{
         margin-left:auto;
         .action_item {
            display: flex;
            align-items: center;
            justify-content: center;
            gap:10px;
            color: ${(props) => props.theme.mainColor};
            border:1px solid ${(props) => props.theme.lightMainColor};
            svg{
               fill:${(props) => props.theme.mainColor};
               width:21px;
               color:${(props) => props.theme.mainColor};
            }
         }
      }
   }
`;
