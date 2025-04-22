import jwt from "jsonwebtoken";

const userAuth = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authorization token missing",
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Handle both possible ID fields
        const userId = decoded.id || decoded._id;
        
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Invalid token format",
            });
        }

        // Attach user to request object
        req.user = { id: userId };
        next();

    } catch (error) {
        console.error("Authentication error:", error);
        
        let message = "Authentication failed";
        if (error.name === 'TokenExpiredError') {
            message = "Token expired";
        } else if (error.name === 'JsonWebTokenError') {
            message = "Invalid token";
        }

        res.status(401).json({
            success: false,
            message,
        });
    }
}

export default userAuth;