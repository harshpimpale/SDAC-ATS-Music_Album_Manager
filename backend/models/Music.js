const mongoose = require('mongoose');

const musicSchema = mongoose.Schema({
    albumName: {
        type: String,
        required: true
    },
    artist: {
        type: String,
        required: true
    },
    releaseYear: {
        type: Number,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    coverImage: {
        type: String,
        required: true
    }
});

const Music = mongoose.model("Music", musicSchema);

module.exports = Music;