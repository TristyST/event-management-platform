const JWT_SECRET: string = process.env.JWT_SECRET || (() => {
    throw new Error(
        "JWT_SECRET is not configured. Check the backend .env file."
    );
})();

export default JWT_SECRET;
