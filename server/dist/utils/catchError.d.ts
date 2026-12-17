import type { NextFunction, Response, Request } from "express";
type AsyncController = (req: Request, res: Response, next: NextFunction) => Promise<any>;
declare const catchErrors: (controller: AsyncController) => AsyncController;
export default catchErrors;
//# sourceMappingURL=catchError.d.ts.map