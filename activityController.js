const multer = require('multer');
const path = require('path');

const LogoStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../FileServer', 'SponsorsLogos'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const RewardTypeStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../FileServer', 'RewardTypesImages'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const uploadRewTypeImg = multer({ storage: RewardTypeStorage });

const uploadLogo = multer({ storage: LogoStorage });

module.exports = { uploadLogo, uploadRewTypeImg };
