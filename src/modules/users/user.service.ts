import { prisma } from "../../db/prisma";
export const createUser = async (email: string) => {
    const user = await prisma.user.create({
        data: { email }
    })
    return user;
}