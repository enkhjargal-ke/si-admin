export const HtmlToText = (html) => {
   var text = html?.replaceAll(/(<([^>]+)>)/g, ' ').replaceAll('&nbsp;', ' ');

   if (text?.replaceAll(/\s/g, '').length === 0) {
      return null;
   } else {
      return text;
   }
};

export const DateRender = (date) => {
   return date ? date?.slice(0, 10) : '';
};

export const Comma = (el) => {
   if (el) {
      //  let number = parseFloat(parseFloat(el).toFixed(2)).toFixed(2) ;
      let number = el.toLocaleString('mn');
      return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
   } else {
      return '';
   }
};

export const CommaPrice = (el) => {
   if (el) {
      //  let number = parseFloat(parseFloat(el).toFixed(2)).toFixed(2) ;
      let number = el.toLocaleString('mn');
      return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
   } else {
      return 0;
   }
};

export const CommaToPrice = (value) => {
   return typeof value === 'number' ? value : parseFloat(value?.replaceAll(',', ''));
};
