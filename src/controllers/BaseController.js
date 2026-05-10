export default class BaseController {
  sendResponse(res, statusCode, data) {
    return res.status(statusCode).json(data);
  }

  handleError(res, error) {
    console.error(error);
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
}
