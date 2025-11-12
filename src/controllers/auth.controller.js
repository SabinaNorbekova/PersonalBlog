import UserModel from '../models/user.model.js'
import { generateToken } from '../helper/jwt.js'
import bcrypt from 'bcrypt'
import { config } from '../config/index.js'
import { ApiError } from '../helper/errorMessage.js'
import { generateOtp } from '../helper/otp.js'
import mongoose from 'mongoose'
import adminModel from '../models/admin.model.js'


