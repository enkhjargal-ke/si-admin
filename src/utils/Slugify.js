import React from 'react';
import styled from 'styled-components';

// export const slugify = (str) =>
//    str
//       .toLowerCase()
//       .trim()
//       // .replace(/[^\w\s-]/g, '')
//       .replace(/[\s_-]+/g, '-')
//       .replace(/^-+|-+$/g, '');

export function slugify(str) {
   const a = {"Ү": "V","ү": "v", "Ө": "u","ө": "u", "Ё": "YO", "Й": "I",  "Ц": "TS", "У": "U", "К": "K", "Е": "E", "Н": "N", "Г": "G", "Ш": "SH", "Щ": "SCH", "З": "Z", "Х": "H", "Ъ": "'", "ё": "yo", "й": "i", "ц": "ts", "у": "u", "к": "k", "е": "e", "н": "n", "г": "g", "ш": "sh", "щ": "sch", "з": "z", "х": "h", "ъ": "'", "Ф": "F", "Ы": "I", "В": "V", "А": "A", "П": "P", "Р": "R", "О": "O", "Л": "L", "Д": "D", "Ж": "J", "Э": "E", "ф": "f", "ы": "i", "в": "v", "а": "a", "п": "p", "р": "r", "о": "o", "л": "l", "д": "d", "ж": "j", "э": "e", "Я": "Ya", "Ч": "CH", "С": "S", "М": "M", "И": "I", "Т": "T", "Ь": "'", "Б": "B", "Ю": "YU", "я": "ya", "ч": "ch", "с": "s", "м": "m", "и": "i", "т": "t", "ь": "'", "б": "b", "ю": "yu" };

   function transliterate(word) {
      return word?.split('')?.map(function (char) {
         return a[char] || char;
      }).join("") ?? '';
   }

   const Translated = transliterate(str)

   return String(Translated)
      .normalize('NFKD') // split accented characters into their base characters and diacritical marks
      .replace(/[\u0300-\u036f]/g, '') // remove all the accents, which happen to be all in the \u03xx UNICODE block.
      .trim() // trim leading or trailing whitespace
      .toLowerCase() // convert to lowercase
      .replace(/[^a-z0-9 -]/g, '') // remove non-alphanumeric characters
      .replace(/\s+/g, '-') // replace spaces with hyphens
      .replace(/-+/g, '-'); // remove consecutive hyphens
}

// export const onlySlug = {
//    pattern: {
//       value: /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/,
//       message: 'Slug - дээр ашиглах боломжгүй тэмдэгт байна',
//    },
// };

export const SlugOnContent = ({ route, slug }) => {
   return (
      <StyledSlug>
         <img src="/temp/slug.png" alt="place" />
         <span className="path_item">
            {route ?? 'product'}
            <span className="line">/</span>
            <span className="slug one_line">{slug}</span>
         </span>
      </StyledSlug>
   );
};

const StyledSlug = styled.div`
   position: relative;
   .path_item {
      position: absolute;
      z-index: 2;
      top: 8.5px;
      font-size: 14px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      left: 303px;
      display: flex;
      gap: 2px;
      align-items: center;
      color: 	#BEBEBE;
      .slug {
         color: #fff;
         max-width: 200px;
      }
   }
   .line {
      font-size: 18px;
      // opacity:0.5;
      font-weight: 300;
   }
   img {
      width: 600px;
   }
`;
