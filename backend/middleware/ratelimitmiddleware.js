const ratelimit = require("express-rate-limit");
const limiter = ratelimit({
    windowsMs: 1 * 60 * 1000,
    limits: 5,
    message: {
        success: false,
        message: "Too many req,Try after sometimes"
    },
    standardHeaders: "draft-8",
    legacyHeaders: false

})

module.exports = limiter;