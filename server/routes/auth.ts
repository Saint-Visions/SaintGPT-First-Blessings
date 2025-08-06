import express, { Request, Response } from "express";
import { AuthService } from "../services/auth-service";

const router = express.Router();

/**
 * Login endpoint
 */
router.post("/login", (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }

    const user = AuthService.authenticate(email, password);

    if (!user) {
      return res.status(401).json({
        error: "Invalid credentials",
        message: "Email or password is incorrect",
      });
    }

    // Generate token
    const token = AuthService.generateToken(user);

    // Return user info without password
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      user: userResponse,
      token,
      message: `Welcome back, ${user.name}!`,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      error: "Internal server error",
    });
  }
});

/**
 * Verify token endpoint
 */
router.post("/verify", (req: Request, res: Response) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        error: "Token is required",
      });
    }

    const user = AuthService.verifyToken(token);

    if (!user) {
      return res.status(401).json({
        error: "Invalid or expired token",
      });
    }

    res.json({
      valid: true,
      user,
    });
  } catch (error) {
    console.error("Token verification error:", error);
    res.status(500).json({
      error: "Internal server error",
    });
  }
});

/**
 * Logout endpoint (client-side token removal)
 */
router.post("/logout", (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Logged out successfully",
  });
});

/**
 * Get current user info
 */
router.get("/me", (req: Request, res: Response) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        error: "No token provided",
      });
    }

    const user = AuthService.verifyToken(token);

    if (!user) {
      return res.status(401).json({
        error: "Invalid or expired token",
      });
    }

    res.json({
      user,
    });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({
      error: "Internal server error",
    });
  }
});

export default router;
