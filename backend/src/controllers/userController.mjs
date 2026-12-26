
import userModel from '../models/userModel.mjs';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { secretToken } from '../../config.mjs';

const registerUser = async (req, res) => {
  try {
    let { name, email, password, role, phone } = req.body;

    if (!name || !email || !password || !phone) {
      return res.status(400).send({
        status: 'failed',
        message: 'Name, email, password and phone are required'
      });
    }

    // Never allow users to register themselves as admins
    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: 'user'
    });

    return res.status(201).send({
      status: 'ok',
      message: 'User registered successfully'
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).send({
        status: 'failed',
        message: 'Email or phone already exists'
      });
    }

    return res.status(500).send({
      status: 'failed',
      message: error.message
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).send({
        status: 'failed',
        message: 'User does not exist'
      });
    }

    const check = await bcrypt.compare(password, user.password);

    if (!check) {
      return res.status(400).send({
        status: 'failed',
        message: 'Invalid credentials'
      });
    }

    const token = jwt.sign(
      { role: user.role, id: user._id },
      secretToken,
      { expiresIn: '24h' }
    );

    const data = {
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      token,
      id: user._id
    };

    return res.status(200).send({
      status: 'ok',
      data
    });

  } catch (error) {
    return res.status(500).send({
      status: 'failed',
      message: error.message
    });
  }
};

// Update only the currently logged-in user's profile

const updateUser = async (req, res) => {
    try {
        const { name, phone } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).send({
                status: "failed",
                message: "Name is required"
            });
        }

        if (!/^\d{10}$/.test(String(phone || ""))) {
            return res.status(400).send({
                status: "failed",
                message: "Please enter a valid 10-digit phone number"
            });
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            req.user._id,
            {
                $set: {
                    name: name.trim(),
                    phone: String(phone)
                }
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).send({
                status: "failed",
                message: "User not found"
            });
        }

        return res.status(200).send({
            status: "ok",
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error) {
        return res.status(500).send({
            status: "failed",
            message: error.message
        });
    }
};


// Users can only view their own profile

const getProfile = async (req, res) => {
    try {
        const id = req.params.id;

        if (String(req.user._id) !== String(id)) {
            return res.status(403).send({
                status: "failed",
                message: "You can only access your own profile"
            });
        }

        const user = await userModel.findById(id).select("-password");

        if (!user) {
            return res.status(404).send({
                status: "failed",
                message: "User not found"
            });
        }

        return res.status(200).send({
            status: "ok",
            data: user
        });

    } catch (error) {
        return res.status(500).send({
            status: "failed",
            message: error.message
        });
    }
};


export {registerUser,loginUser,updateUser,getProfile}