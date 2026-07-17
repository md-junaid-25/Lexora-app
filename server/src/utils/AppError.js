// A small typed error so controllers can just `throw new AppError(...)`
// and the central error handler knows exactly what status/message to send.
export class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}
