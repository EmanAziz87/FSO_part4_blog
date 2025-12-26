const logger = require("./logger");

const requestLogger = (request, response, next) => {
  logger.info("--------------------");
  logger.info("METHOD: ", request.method);
  logger.info("PATH: ", request.path);
  logger.info("BODY", request.body);
  logger.info("--------------------");
  next();
};

const unknownEndpoint = (request, response, next) => {
  response.status("404").json({ error: "That url does not exist" });
  next();
};

const errorHandler = (error, request, response, next) => {
  logger.error(error.message);

  if (error.name === "CastError") {
    return response.status(400).json({ error: "malformatted id" });
  } else if (error.name === "ValidationError") {
    return response
      .status(400)
      .json({ error: "request body contains invalid content" });
  }

  next(error);
};

module.exports = { requestLogger, unknownEndpoint, errorHandler };
