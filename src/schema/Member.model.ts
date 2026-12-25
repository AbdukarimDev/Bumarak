import mongoose, { Schema } from "mongoose";
import { MemberStatus, MemberType } from "../libs/enums/member.enum";

const memberSchema = new Schema({
    memberType: {
        type: String, 
        enum: MemberType
        default: MemberType.USER,
    },

    memberStatus: {
        type: String,
        enum: 
        default: MemberStatus.ACTIVE,
    },

    memberNick: {
        type: String, 
        index: {unique: true, sparse: true }, 
        reuqire: true, 
    }, 

    memberPhone: {
        type: String, 
        index: { unique: true, sparse: true }, 
        required: true,
    },

    memberPassword: {
        type: String, 
        select: false,
        required: true,

    },

    memberAdress: {
        type: String, 
    },

    memberDesc: {
        type: String,

    },

    memberImage: {
        type: String,
    },

    memberPoints: {
        type: Number,
        default: 0,
    },

},
{
    timestamps: true
} //UpdatedAt, CereatedAt
);

export default mongoose.model('Member', memberSchema);