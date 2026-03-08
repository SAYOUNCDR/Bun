import { Elysia } from "elysia";
import { prisma } from "../db/prisma";

export const prismaPlugin = new Elysia().decorate("prisma", prisma);
