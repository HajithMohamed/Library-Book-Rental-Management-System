export {};

declare global {
    namespace Express {
        interface AuthenticatedUser {
            id: string;
            email: string;
            userName: string;
        }

        interface Request {
            user?: AuthenticatedUser;
        }
    }
}
