import dotenv from 'dotenv'
dotenv.config()

console.log('Server started', process.env.MONGO_URL);