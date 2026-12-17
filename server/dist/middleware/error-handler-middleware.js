import { INTERNAL_SERVER_ERROR } from "../constants/http.js";
const errorHandler = (error, req, res, next) => {
    console.log(`Path ${req.path}`, error);
    return res.status(INTERNAL_SERVER_ERROR).send("Internal Sever Error");
};
export default errorHandler;
//# sourceMappingURL=error-handler-middleware.js.map