import messageAlert from "./MessageAlert"

const SetErrorToInput = (data, setError, alert) =>{
    if(data.errors && (data.errors??[]).length > 0){
        data.errors.forEach((item, index) => setError(item.field, { type: 'manual', message: item.message}, { shouldFocus: index === 0 } ))
    }else{
        if(alert){
            messageAlert(data.message)
        }else{
            return
        }
    }
}

export default SetErrorToInput