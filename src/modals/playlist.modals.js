import mongoose, { Schema } from 'mongoose';

const playlistSchema = new Schema({

    name: {
        type: String,
        required: true
    },
    discription: {
        type: String,
        required: true
    },
    viedos: [
        {
            type: Schema.Types.ObjectId,
            ref: "Viedo"
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "Viedo"
    }

}, { timestamps: true });

export const Playlist = mongoose.model("Playlist", playlistSchema);