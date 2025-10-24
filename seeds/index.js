require('dotenv').config();

const mongoose = require('mongoose');
const cities = require('./cities');
const { places, descriptors, descriptions } = require('./seedHelpers');
const Campground = require('../models/campground');
const User = require('../models/user');
const dbUrl = process.env.DB_URL;
const { cloudinary } = require('../cloudinary');
const fs = require('fs'); 
const path = require('path'); 

mongoose.connect(dbUrl)
    .then(() => {
        console.log("Database connected");
    })
    .catch(err => {
        console.error("Connection error:", err);
    });

const sample = array => array[Math.floor(Math.random() * array.length)];

const getRandomImages = (imageFiles, count) => {
    const shuffled = [...imageFiles].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};

const seedDB = async () => {
    await Campground.deleteMany({});
    const user = await User.findOne({ username: 'Khushi' });
    if (!user) {
        console.log("Could not find user 'khushi'. Please create this user first or change the username.");
        mongoose.connection.close();
        return;
    }
    const imageDir = path.join(__dirname, 'images');
    const imageFiles = fs.readdirSync(imageDir);
    if (imageFiles.length === 0) {
        console.log('No images found in the seeds/images folder. Please add some.');
        mongoose.connection.close();
        return;
    }
    for (let i = 0; i < 50; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 3000) + 1500;
        const imagesToUpload = getRandomImages(imageFiles, ((2 * i)/3) + 1);
        const uploadedImages = [];
        for (const imageFile of imagesToUpload) {
            try {
                const filePath = path.join(imageDir, imageFile);
                const result = await cloudinary.uploader.upload(filePath, {
                    folder: 'YelpCamp' 
                });
                uploadedImages.push({
                    url: result.secure_url,
                    filename: result.public_id
                });
            } catch (err) {
                console.error('Error uploading image to Cloudinary:', err);
            }
        }
        const camp = new Campground({
            author: user._id, 
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            description: sample(descriptions),
            price,
            geometry: {
                type: "Point",
                coordinates: [
                    cities[random1000].longitude,
                    cities[random1000].latitude,
                ]
            },
            images: uploadedImages
        });
        await camp.save();
    }
}     

seedDB().then(() => {
    console.log('Database seeding complete!');
    mongoose.connection.close();
});
