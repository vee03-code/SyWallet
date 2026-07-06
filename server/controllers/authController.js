import asyncHandler from 'express-async-handler'
import generateToken from '../utils/generateToken.js'
import User from '../models/user.js'

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email })

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    })
  } else {
    res.status(401)
    throw new Error('Invalid email or password')
  }
})

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {

  const {
    username,
    firstName,
    lastName,
    email,
    password,
    isAdmin,
    userType,
  } = req.body

  const usernameExists = await User.findOne({
    username: username.toLowerCase(),
  })

  if (usernameExists) {
    res.status(400)
    throw new Error("Username already exists")
  }

  const emailExists = await User.findOne({
    email,
  })

  if (emailExists) {
    res.status(400)
    throw new Error("Email already exists")
  }

  const user = await User.create({
  username: username.toLowerCase(),
  firstName,
  lastName,
  email,
  password,
  balance: 0,
  isAdmin,
  userType,
})

if (user) {
  res.status(201).json({
    _id: user._id,
    username: user.username,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    balance: user.balance,
    isAdmin: user.isAdmin,
    userType: user.userType,
    token: generateToken(user._id),
  })
} else {
  res.status(400)
  throw new Error("Invalid user data")
}
})

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)

  if (user) {
    res.status(200).json({
      _id: user._id,
  username: user.username,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  balance: user.balance,
  isAdmin: user.isAdmin,
  userType: user.userType,
    })
  } else {
    res.status(404)
    throw new Error('User not found')
  }
})

export {
  authUser,
  registerUser,
  getUserProfile,
}