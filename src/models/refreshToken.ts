import { Schema, model } from 'mongoose';
import { env } from '../config/env';

const refreshTokenSchema = new Schema(
  {
    tokenHash: { type: String, required: true, unique: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    // TTL index: MongoDB deletes the document automatically once this date passes
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  { timestamps: true }
);

// How long a refresh token lasts (the controller uses this for the cookie too)
export const REFRESH_TOKEN_MS = env.refreshTokenTtlDays * 24 * 60 * 60 * 1000;

export const RefreshTokenModel = model('RefreshToken', refreshTokenSchema);
