export class ResponseHandler {
    message;
    statusCode;
    data;
    success;
    constructor(message, statusCode = 200, data = {}) {
        this.message = message;
        this.statusCode = statusCode;
        this.data = data;
        this.success = statusCode >= 200 && statusCode < 300;
    }
}
//# sourceMappingURL=res_handler.js.map