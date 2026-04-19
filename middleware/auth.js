const REQUIRED_HEADER = "x-api-key";

export default function authMiddleware(req, res, next) {
  const headerValue = req.get(REQUIRED_HEADER);
  if (!headerValue) {
    return res
      .status(403)
      .json({ message: `Error: falta la capcalera ${REQUIRED_HEADER}` });
  }

  next();
}
