import mongoose from 'mongoose';

const videoGameSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    platform: { type: String },
    year: { type: Number },
    genre: { type: String },
    image: { type: String },
    url: { type: String } // enlace oficial del juego
  },
  { timestamps: true }
);

const VideoGame = mongoose.model('VideoGame', videoGameSchema);
export default VideoGame;
