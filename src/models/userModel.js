import pool from "../config/db.js";

export const getAllUsersService = async () => {
    const result = await pool.query("Select * from Expenses");
    return result.rows;
};

export const getUserByIdService = async (id) => {
    const result = await pool.query(
        "Select * from Expenses where id = $1",
        [id]
    );
    return result.rows[0];
};

export const createUserService = async (Description, Cost, Date) => {
    const result = await pool.query(
        "Insert into Expenses (Description, Cost, Date) values ($1, $2, $3) RETURNING *",
        [Description, Cost, Date]
    );
    return result.rows[0];
};

export const updateUserService = async (id, Description, Cost, Date) => {
    const result = await pool.query(
        "Update Expenses set Description=$1, Cost=$2, Date=$3 where id = $4",
        [Description, Cost, Date, id]
    );
    return result.rows[0];
};

export const deleteUserService = async (id) => {
    const result = await pool.query(
        "Delete from Expenses where id = $1",
        [id]
    );
    return result.rows[0];
};