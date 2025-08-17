export function error404Middleware (req, res, _next) {
  
  res.status(404).json({ "error": "Ressource Not found" });
};

export function errorMiddleware (error, req, res, _next) {
  console.error(error);
  if (error.name === "ZodError") {
    // on renvoie une erreur 400
    res.status(400).json({
      "error: requested format:": error.issues[0].expected,
      "error message:" : error.issues[0].message
    });
    return;
  }

  res.status(500).json({ "error": "Unexpected server error. Please try again later." });
};