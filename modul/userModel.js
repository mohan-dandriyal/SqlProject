import { connectDB } from '../dbConnection.js'

export const userModel = {
    getAll: async () => {
        const [rows] = await connectDB.execute("SELECT * FROM users");
        return rows
    },
    create: async ({ Name, Email }) => {
        const [result] = await connectDB.execute("INSERT  INTO users(Name, Email) VALUES(?, ?)", [Name, Email])
        return result
    },

    update: async ({ Name, Email}, id) => {
        const [result] = await connectDB.execute("UPDATE users SET Name= ? WHERE id = ?", [Name, id])
        return result
    },

     delete: async (id) => {
        const [result] = await connectDB.execute("DELETE FROM users WHERE id = ?", [id])
        return result?.affectedRows
    }
}