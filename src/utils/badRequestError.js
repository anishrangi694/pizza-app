const AppError = require("./appError");

class BadRequestError extends AppError{
    
    constructor(inavalidParams){
        //invalidParams: [param1,param2,..]

        let message=" ";
        inavalidParams.forEach(params => message += `${params}\n`);

        super(`the request has the following invalid parameters : \n ${invalidParams}`,400);
        
    }
}

module.exports= BadRequestError;