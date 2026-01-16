import {} from "express";
export function asyncHandler(handler) {
    return async function (req, res, next) {
        try {
            await handler(req, res, next);
        }
        catch (error) {
            next(error);
        }
    };
}
//# sourceMappingURL=asyncHandler.js.map