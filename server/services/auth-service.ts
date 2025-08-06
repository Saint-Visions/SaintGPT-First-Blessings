// Simple authentication for specific SaintVisionAI users
interface AuthUser {
  email: string;
  password: string;
  plan: "unlimited"; // Both accounts get unlimited access
  name: string;
}

const AUTHORIZED_USERS: AuthUser[] = [
  {
    email: "ryan@cookinknowledge.com",
    password: "Ayden0428$$",
    plan: "unlimited",
    name: "Ryan Capatosto (Cookin Knowledge)",
  },
  {
    email: "ryan@saintvisionai.com",
    password: "Ayden0428$$",
    plan: "unlimited",
    name: "Ryan Capatosto (SaintVisionAI)",
  },
];

export class AuthService {
  /**
   * Authenticate user with email and password
   */
  static authenticate(email: string, password: string): AuthUser | null {
    const user = AUTHORIZED_USERS.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password,
    );

    return user || null;
  }

  /**
   * Check if email is authorized
   */
  static isAuthorizedEmail(email: string): boolean {
    return AUTHORIZED_USERS.some(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );
  }

  /**
   * Get user by email (without password)
   */
  static getUserByEmail(email: string): Omit<AuthUser, "password"> | null {
    const user = AUTHORIZED_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );

    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }

    return null;
  }

  /**
   * Generate a simple JWT-like token (for demo purposes)
   */
  static generateToken(user: AuthUser): string {
    const payload = {
      email: user.email,
      plan: user.plan,
      name: user.name,
      iat: Date.now(),
    };

    // In production, use a proper JWT library with secret
    return Buffer.from(JSON.stringify(payload)).toString("base64");
  }

  /**
   * Verify and decode token
   */
  static verifyToken(token: string): Omit<AuthUser, "password"> | null {
    try {
      const payload = JSON.parse(Buffer.from(token, "base64").toString());

      // Check if user still exists and token isn't too old (24 hours)
      const user = this.getUserByEmail(payload.email);
      const tokenAge = Date.now() - payload.iat;
      const maxAge = 24 * 60 * 60 * 1000; // 24 hours

      if (user && tokenAge < maxAge) {
        return user;
      }

      return null;
    } catch (error) {
      return null;
    }
  }
}
