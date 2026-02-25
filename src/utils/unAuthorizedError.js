const AppError = require("./appError");

class UnAuthorizedError extends AppError{
    constructor(){
        super('user is not autorized properly,401')
    }
}

module.exports= UnAuthorizedError;