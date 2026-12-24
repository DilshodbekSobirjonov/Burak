import dotenv from 'dotenv'
dotenv.config()

import dns from 'dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

import mongoose from 'mongoose';

mongoose.connect(process.env.MONGO_URL as string, {})
.then ( (data) => {
    console.log('mongodb connection succesfull')
    const port = process.env.PORT ?? 3003
}) 
.catch ((err) => {
    console.log('error on connection', err)
})