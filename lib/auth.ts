import { SessionOptions } from 'iron-session';
import { SiweMessage } from 'siwe';

export interface SessionData {
  nonce?: string;
  address?: string;
  chainId?: number;
  isLoggedIn?: boolean;
}

export const sessionOptions: SessionOptions = {
  cookieName: 'speakstake_session',
  password: process.env.NEXTAUTH_SECRET || 'complex_password_at_least_32_characters_long',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 1 week
  },
};

export async function verifySignature(
  message: string,
  signature: string,
  address: string
): Promise<boolean> {
  try {
    const siweMessage = new SiweMessage(message);
    const { data: fields } = await siweMessage.verify({ signature });
    
    return fields.address?.toLowerCase() === address.toLowerCase();
  } catch (error) {
    return false;
  }
}