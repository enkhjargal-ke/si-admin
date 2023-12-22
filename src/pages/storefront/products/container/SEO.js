import React from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { HtmlToText } from 'utils/CellRenders';
import { FcGoogle } from 'react-icons/fc';
import { getWeb } from 'pages/general/components/useQueryFn';
import { GoogleSearch } from 'components/svgs/advanced';
// import { Button } from 'components/custom';
// import { Design } from 'components/svgs/menu';

const SEO = ({ product }) => {
   const { storeid } = useParams();
   const { data:webData } = getWeb({ storeid });
   // const webData = queryData(qKey.web, storeid)

   // let title = product?.name ? product?.name : `Бүтээгдэхүүний нэр`
   // console.log(console.log(new Date().toLocaleString( 'mn', { timeZoneName: 'short' } ) , "123date"))

   // console.log(product.metaTitle);

   return (
      <StyledSeo>
         <div className="google_preview">
            <div className="header_parent">
               <div className="icon_parent">
                  {/* <img src={webData?.renderData?.mainconfig?.thumbnail} /> */}
                  <FcGoogle />
               </div>
               <div className="text_parent">
                  <div className="title_big">{webData?.name}</div>
                  <div className="urls">https://{webData?.domain}.mn</div>
               </div>
            </div>
            <p className="item title">{product.metaTitle?.at(0) ? product.metaTitle : 'Бүтээгдэхүүний нэр'}</p>
            {/* <p className="item link">https://siro-shop.mn/products/{product.metaTitle ?? 'Бүтээгдэхүүний нэр'}</p> */}
            <p className="description">
               {product.metaDescription
                  ? HtmlToText(product?.metaDescription.slice(0, 200))
                  : `Шинээр ирсэн бараа бүтээгдэхүүний мэдээллийг хүлээн авах, урьдчилсан захиалга хийх`}

               {product?.metaDescription?.length >= 200 ? `...` : ``}
            </p>
         </div>
         <div className="icon">
            {/* <Button icon={<Design />} width="100%" variant="secondary">Засах</Button> */}
            <GoogleSearch className='custom_svg' />
         </div>
      </StyledSeo>
   );
};

export default SEO;

const StyledSeo = styled.div`
   display: grid;
   grid-template-columns: 75% 1fr;
   align-items: center;
   grid-gap:30px;
   .icon {
      display: grid;
      place-items: end;
      grid-gap:10px;
      .custom_svg{
         svg {
            width: 80px;
            height: 80px;
         }
      }
   }
   .google_preview {
      .header_parent {
         display: grid;
         grid-template-columns: auto 1fr;
         gap: 15px;
         margin-bottom: 14px;
         .text_parent {
            .title_big {
               color: ${(props) => props.theme.textColor};
               font-size: ${(props) => props.theme.fs2};
               font-weight: ${(props) => props.theme.fontSemiBold};
               margin-bottom: 5px;
            }
         }
         .icon_parent {
            width: 38px;
            height: 38px;
            background-color: ${(props) => props.theme.bgHover};
            border-radius: 50%;
            display: grid;
            place-items: center;
            overflow: hidden;
            padding: 4px;
            svg {
               font-size: 28px;
            }
         }
      }
      .item {
         margin-bottom: 4px;
      }
      .title {
         color: #1a0dab;
         font-size: ${(props) => props.theme.fs4};
         overflow-wrap: break-word;
         word-break: break-word;
         margin-bottom: 6px;
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
      .link {
         color: #006621;
      }
      .description {
         word-wrap: break-word;
         color: ${(props) => props.theme.lightTextColor};
         line-height: 1.5rem;
      }
   }
`;
