require('dotenv').config();
const bcrypt = require('bcrypt');

const User = require('../models/user');
const jwt = require('jsonwebtoken');
const saltRounds = 10;

const createUserService = async (name, email, password) => {
    try {
        //check user exist
        const user = await User.findOne({ email });
        if (user) {
            console.log(`> user exist, chon 1 email khac: ${email}`);
            return null;
        }

        //hash user password
        const hashPassword = await bcrypt.hash(password, saltRounds);
        //save user to database
        let result = await User.create({
            name: name,
            email: email,
            password: hashPassword,
            role: "User"
        });
        return result;
    } catch (error) {
        console.log(error);
        return null;
    }
}

const loginService = async (email, password) => {
    try {
        //fetch user by email
        const user = await User.findOne({ email: email });
        if (user) {
            //compare password
            const isMatchPassword = await bcrypt.compare(password, user.password);
            if (isMatchPassword) {
                //EC: 0,
                //EM: "Email/Password khong hop le"
                const access_token = jwt.sign(
                    {
                        name: user.name,
                        email: user.email
                    },
                    process.env.JWT_SECRET,
                    {
                        expiresIn: process.env.JWT_EXPIRE
                    }
                );
                return {
                    EC: 0,
                    access_token,
                    user: {
                        name: user.name,
                        email: user.email
                    }
                };
            }
        } else {
            const payload = {
                name: user.name,
                email: user.email
            };
            const access_token = jwt.sign(payload, process.env.JWT_SECRET);
            return {
                EC: 0,
                access_token,
                user: {
                    name: user.name,
                    email: user.email
                }
            };
        }
    } catch (error) {
        console.log(error);
        return null;
    }
}

const getUserService = async () => {
    try {
        let result = await User.find({}).select("-password");
        return result;
    } catch (error) {
        console.log(error);
        return null;
    }
}

module.exports = {
    createUserService,
    loginService,
    getUserService
}