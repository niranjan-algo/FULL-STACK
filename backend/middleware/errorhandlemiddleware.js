const errormiddleware = (err, req, res, next) => {
    const statusCode = err.statusCode || 500
    res(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    })
}

module.exports = errormiddleware;