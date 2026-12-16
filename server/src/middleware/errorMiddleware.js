export function notFoundHandler(req, res, next) {
  res.status(404).json({
    error: {
      message: `Route not found: ${req.method} ${req.originalUrl}`,
    },
  })
}

export function errorHandler(err, req, res, next) {
  const status =
    err.status ??
    err.statusCode ??
    (err.name === 'ValidationError' || err.name === 'CastError' ? 400 : 500)

  if (status >= 500) {
    console.error(err)
  }

  res.status(status).json({
    error: {
      message: status >= 500 ? 'Internal server error' : err.message,
    },
  })
}
