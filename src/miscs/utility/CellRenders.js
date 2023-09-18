export const HtmlToText = (html) => {
    var text = html?.replace(/(<([^>]+)>)/g, '');
    if (text?.replace(/\s/g, '').length === 0) {
       return null;
    } else {
       return text;
    }
 };
 
 export const DateRender = (date) => {
    return date ? date?.slice(0, 10) : '';
 };
 
 export const Comma = (el) => {
    if(el){
       let number = parseFloat(parseFloat(el).toFixed(2)).toFixed(2) ;
       number=number.toLocaleString('mn'); 
       return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }else{
        return ''
    }
 }