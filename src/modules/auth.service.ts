
import bcrypt from "bcrypt"
import { pool } from "../config/db";
import jwt from "jsonwebtoken";
const createSignupUserIntoDB = async (payload:any) => { 
    const { name, email, password, role } = payload;

        // Password hash
        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(`
            INSERT INTO users(name, email, password, role)
            VALUES($1, $2, $3, $4)
            RETURNING id, name, email, role, created_at, updated_at
        `, [name, email, hashedPassword, role || "attendee"]);
        return result
}
const createLoginUserIntoDB = async (
    payload: { email: string; password: string }
) => {
    const { email, password } = payload;

    const user = await pool.query(`
        SELECT id, name, email, password, role
        FROM users
        WHERE email = $1
    `, [email]);

    if (user.rowCount === 0) {
        throw new Error("Invalid credentials");
    }

    const matchPassword = await bcrypt.compare(
        password,
        user.rows[0].password
    );

    if (!matchPassword) {
        throw new Error("Invalid credentials");
    }

    const jwtPayload = {
        id: user.rows[0].id,
        role: user.rows[0].role
    };

    const accessToken = jwt.sign(
        jwtPayload,
        "sdfghsddaddddddddd",
        { expiresIn: "1d" }
    );

    return {
        token: accessToken,
        user: {
            id: user.rows[0].id,
            name: user.rows[0].name,
            email: user.rows[0].email,
            role: user.rows[0].role
        }
    };
};
export const authService = {
   createSignupUserIntoDB,createLoginUserIntoDB
}