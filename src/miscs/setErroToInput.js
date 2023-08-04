import messageAlert from "./MessageAlert"

const SetErrorToInput = (data, setError) =>{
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