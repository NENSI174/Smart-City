import { pool } from "../config/db"; //  Correct relative path
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

interface User {
  id: number;
  name: string;
  email: string;
}

export class AuthService {
  //  REGISTER
  async register(name: string, email: string, password: string): Promise<User> {
    // Check if user already exists
    const existing = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (existing.rows.length > 0) {
      throw new Error("User already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const newUserResult = await pool.query(
      `INSERT INTO users (name, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, name, email`,
      [name, email, hashedPassword]
    );

    return newUserResult.rows[0];
  }

  //  LOGIN
  async login(
    email: string,
    password: string
  ): Promise<{ user: User; token: string }> {
    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    const userRow = userResult.rows[0];

    if (!userRow) {
      throw new Error("Invalid credentials");
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, userRow.password);

    if (!isMatch) {
      throw new Error("Invalid credentials");
    }

    // Generate JWT
    const token = jwt.sign(
      { id: userRow.id },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    

    const user: User = {
      id: userRow.id,
      name: userRow.name,
      email: userRow.email,
    };

    return { user, token };
  }
}
