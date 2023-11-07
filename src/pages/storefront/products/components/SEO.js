import React from 'react';
import styled from 'styled-components';
import { HtmlToText } from 'utils/CellRenders';
import { GoogleSearch } from 'components/svgs/advanced';

const SEO = ({ product }) => {
   let title = product?.title ? product?.title : `Бүтээгдэхүүний нэр`
   return (
      <StyledSeo>
         <div className="google_preview">
            <p className="item title">{title}</p>
            <p className="item link">https://siro-shop.mn/products/{title}</p>
            <p className="description">
               {product.description ? HtmlToText(product.description)?.slice(0,100):`Шинээр ирсэн бараа бүтээгдэхүүний мэдээллийг хүлээн авах, урьдчилсан захиалга хийх`}
            </p>
         </div>
         <div className='icon'><GoogleSearch /></div>
      </StyledSeo>
   );
};

export default SEO;

const StyledSeo = styled.div`
   display:grid;
   grid-template-columns:75% 1fr;
   align-items:center;
   .icon{
      display:grid;
      place-items:center;
      svg{
         width:80px;
         height:80px;
      }
   }
   .google_preview {
        .item{
            margin-bottom:4px;
        }
        .title{
            font-weight:500;
            color: #1a0dab;
            font-size: ${props=>props.theme.fs4};
            overflow-wrap: break-word;
            word-break: break-word;
            margin-bottom:8px;
        }
        .link{
            color: #006621;
        }
        .description{
            word-wrap: break-word;
            color: #545454;
            line-height: 1.125rem;
        }
   }
`;
