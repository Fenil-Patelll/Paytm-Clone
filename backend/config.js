require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set. Copy backend/.env.example to backend/.env and set it.");
}

module.exports  = JWT_SECRET;
