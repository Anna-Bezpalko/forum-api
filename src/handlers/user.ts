import type { Request, Response } from "express";
import type { UserService } from "../services/user.js";
import { setAuthCookies } from "../utils/authCookies.js";

export function createUserHandlers(service: UserService) {
  return {
    async register(req: Request, res: Response) {
      const { name, email, password } = req.body;

      try {
        const user = await service.register({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        });

        return res.status(201).json({
          id: user.id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
        });
      } catch (error) {
        if (
          error instanceof Error &&
          error.message === "EMAIL_ALREADY_EXISTS"
        ) {
          return res.status(409).json({
            message: "Email already exists",
          });
        }

        console.error(error);
        return res.status(500).json({
          message: "Internal server error",
        });
      }
    },

    async login(req: Request, res: Response) {
      const { email, password } = req.body;

      try {
        const tokens = await service.login(
          email.trim().toLowerCase(),
          password,
        );

        setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

        return res.status(200).json({ message: "Login successful" });
      } catch (error) {
        if (error instanceof Error && error.message === "INVALID_CREDENTIALS") {
          return res.status(401).json({ message: "Invalid email or password" });
        }

        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
      }
    },
  };
}
