import messageAlert from './MessageAlert';

const SetErrorToInput = (data, setError) => {
   if (Array.isArray(data?.message)) {
      data.message.forEach((item, index) => setError(item.field, { type: 'manual', message: item.message }, { shouldFocus: index === 0 }));
   } else {
      messageAlert(data.message, 'error');
      // if(alert){
      //     messageAlert(data.error, 'error')
      // }else{
      //     return
      // }
   }
};

export default SetErrorToInput;

export const validPassword = {
   required: 'Утга оруулна уу',
   maxLength: {
      value: 255,
      message: 'Нууц үгийн урт 255-аас ихгүй байх',
   },
   minLength: {
      value: 8,
      message: 'Нууц үгийн урт 8-аас багагүй байх',
   },
   pattern: {
      value: /^(?!\s+)(?!.*\s+$)(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[$^*.[\]{}()?"!@#%&/\\,><':;|_~`=+\- ])[A-Za-z0-9$^*.[\]{}()?"!@#%&/\\,><':;|_~`=+\- ]{8,256}$/,
      message: 'Багадаа 1 тэмдэгт болон 1 Том үсэг бас Тоо ашиглах!',
   },
};

export const olyMnText = {
   pattern: {
      value: /^[-а-яА-ЯЁёҮүӨө ]*$/,
      message: 'Зөвхөн кириллээр үсэг ашиглана уу',
   },
};

export const ExceptMN = {
   pattern: {
      value: /^[a-zA-Z0-9\n!@#$%^&*()_+={}[\]:;"'<>,.?/|~` ]*$/,
      message: 'Агуулга зөвхөн латин үсэг, тоо, таслал, цифр, нэмэлт тэмдэгт агуулж болно',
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
      message: 'Утасны дугаар 8 оронтой тоо байх ёстой',
   },
};

export const validDomain = {
   maxLength: {
      value: 20,
      message: 'Үсэгний урт 20-аас ихгүй байх',
   },
   minLength: {
      value: 3,
      message: 'Үсэгний урт 3-аас багагүй байх',
   },
   pattern: {
      value: /^[a-z0-9]+$/,
      message: 'Зөвхөн жижиг энгийн англи текст болон тоо ашиглана зай авалгүйгээр',
   },
};
