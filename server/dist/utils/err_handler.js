export class ErrorHandler extends Error {
    statusCode;
    data;
    errors;
    success;
    constructor(message = "Something went wrong!", statusCode = 500, data = {}, errors = [], stack = "") {
        super(message);
        this.statusCode = statusCode;
        this.data = data;
        this.errors = errors;
        this.success = false;
        if (stack) {
            this.stack = stack;
        }
        else {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}
//# sourceMappingURL=err_handler.js.map