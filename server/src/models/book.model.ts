import {Schema, model, InferSchemaType, Types,} from "mongoose";

const bookSchema = new Schema({
    title: {type: String, required: true, unique: true, trim: true},
    author: {type: String, required: true, trim: true},
    yearPublication: {type: String, required: true, trim: true},
    publisher: {type: String, required: true, trim: true},
    category: {type: String, required: true, trim: true},
    location: {type: String, required: true, trim: true},
}, {
    timestamps: true,
    versionKey: false,
    toJSON: {
        transform: (_, ret) => {
            ret.id = ret._id.toString?.();
            return ret;
        }
    }
});

export type BookDoc = InferSchemaType<typeof bookSchema> & { _id: Types.ObjectId };

export const Book = model<BookDoc>("Book", bookSchema);