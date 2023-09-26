import messageAlert from "./MessageAlert"

const SetErrorToInput = (data, setError) =>{
    console.log(data?.message, "------123")
    if(Array.isArray(data?.message)){
        data.message.forEach((item, index) => setError(item.field, { type: 'manual', message: item.message}, { shouldFocus: index === 0 } ))
    }else{
        messageAlert(data.message, 'error')
        // if(alert){
        //     messageAlert(data.error, 'error')
        // }else{
        //     return
        // }
    }
}

export default SetErrorToInput

export const olyMnText = {
    pattern: {
       value: /^[-а-яА-ЯЁёҮүӨө ]*$/,
       message: 'Зөвхөн кириллээр үсэг ашиглана уу',
    },
 };
 
 export const validEmail = {
    pattern: {
       value: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
       message: 'Е-мэйл хаяг аа зөв оруулна уу',
    },
 };
 
 export const validPhoneNum = {
     pattern: {
        value: /^[0-9]{8}$/,
        message: 'Утасны дугаар 8 оронтой байх ёстой',
     },
 };
 