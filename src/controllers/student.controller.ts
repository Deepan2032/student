import { Request, Response } from "express";
import { pool } from "../db/mysql";
// import { CreateStudentDTO, UpdateStudentDTO } from "../models/student.model";
import { CreateStudentDTO, UpdateStudentDTO } from "../model/student.model";

// CREATE
export const createStudent = async (req: Request, res: Response) => {
  try {
    const body: CreateStudentDTO = req.body;
    console.log(body);
    if (body.name && body.email && body.age && body.phone_number) {
  
    const [result] = await pool.execute(
      "INSERT INTO students (name, email, age, phone_number) VALUES (?, ?, ?, ?)",
      [body.name, body.email, body.age, body.phone_number]
    );

    const insertId = (result as any).insertId;
    const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [
      insertId,
    ]);
    return res.status(201).json((rows as any)[0]);
  }else {
    return res.status(400).json({ message: "name, email, age, phone_number required" });
  }

  } catch (err: any) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Email already exists" });
    }
    return res.status(500).json({ message: err.message });
  }
};

// READ ALL
export const getStudents = async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM students ORDER BY id DESC");
    return res.json(rows);
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
};

// READ ONE
export const getStudentById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const [rows] = await pool.execute(
      "SELECT * FROM students WHERE id = ?",
      [id]
    );

    const student = (rows as any)[0];
    if (!student) return res.status(404).json({ message: "Student not found" });

    return res.json(student);
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
};

// UPDATE
export const updateStudent = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const body: UpdateStudentDTO = req.body;

    const [existing] = await pool.execute(
      "SELECT id FROM students WHERE id = ?",
      [id]
    );

    if ((existing as any).length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    await pool.execute(
      `UPDATE students
       SET name  = COALESCE(?, name),
           email = COALESCE(?, email),
           age   = COALESCE(?, age),
           phone_number = COALESCE(?, phone_number)
       WHERE id = ?`,
      [body.name ?? null, body.email ?? null, body.age ?? null,body.phone_number ?? id]
    );

    const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [
      id,
    ]);

    return res.json((rows as any)[0]);
  } catch (err: any) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Email already exists" });
    }
    return res.status(500).json({ message: err.message });
  }
};

// DELETE
export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const [result] = await pool.execute(
      "DELETE FROM students WHERE id = ?",
      [id]
    );

    if ((result as any).affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(204).send();
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
};
