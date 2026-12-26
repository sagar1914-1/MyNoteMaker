
import jwt from 'jsonwebtoken';
import { secretToken } from '../../config.mjs';
import userModel from '../models/userModel.mjs';

const authentication = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).send({
        status: 'failed',
        message: 'Please login to continue'
      });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, secretToken);

    const user = await userModel.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).send({
        status: 'failed',
        message: 'User not found'
      });
    }

    req.token = decoded;
    req.user = user;

    next();

  } catch (error) {
    return res.status(401).send({
      status: 'failed',
      message: 'Invalid or expired token. Please login again.'
    });
  }
};

// Admin-only authorization
const authorization = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).send({
        status: 'failed',
        message: 'Please login first'
      });
    }

    if (req.user.role !== 'admin') {
      return res.status(403).send({
        status: 'failed',
        message: 'Admin authorization required'
      });
    }

    next();

  } catch (error) {
    return res.status(500).send({
      status: 'failed',
      message: error.message
    });
  }
};

export { authentication, authorization };
