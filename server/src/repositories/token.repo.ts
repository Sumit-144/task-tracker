import  prisma from "../config/prisma.js";
type CreateRefreshToken = {
    token: string,
    familyId: string,
    userId: string,
    expiresAt: Date
}


// Create refresh token 
export const createRefreshToken = async (data: CreateRefreshToken) => {
    return prisma.refreshToken.create({data});
}

// Find refresh token
export const findRefreshToken = async (token: string) => {
    return prisma.refreshToken.findUnique({
        where: {token},
        include: {user: true}
    })
}

// Delete refresh token
export const deleteRefreshToken = async (token: string) => {
    try {
        return await prisma.refreshToken.delete({ where: { token } });
    } catch (err: any) {
        if (err.code === 'P2025') {
            return;
        }
        throw err;
    }
}

// Delete all refresh tokens in case of reuse detected
export const deleteTokenFamily = async (familyId: string) => {
    return prisma.refreshToken.deleteMany({
        where: {familyId}
    })
}

// Delete all user tokens to logout user from all devices
export const deleteAllUserTokens = async (userId: string) => {
    return prisma.refreshToken.deleteMany({
        where: {userId}
    });
}