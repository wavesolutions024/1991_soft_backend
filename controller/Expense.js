import { database } from "../db/database.js";

export const addExpense = async (req, res) => {
  try {
    const payload = JSON.parse(req.body.payload);

    const receipt = req.file?.filename;
    const franchiesCode = req.user.franchiesId;

    const { expenseType, amount, description, paymentMethod,date } = payload;

    let fileUrl = `https://backend.1991tattoos.com/images/receipts/${receipt}`;

    

    

    if(receipt === undefined){
      fileUrl = null
    }

    const query = `
      INSERT INTO expenses
      (
        franchiesCode,
        expenseType,
        amount,
        description,
        paymentMethod,
        recietImage,
        date
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      franchiesCode,
      expenseType,
      amount,
      description,
      paymentMethod,
      fileUrl,
      date
    ];

    const [response] = await database.query(query, values);
        const pdata = JSON.stringify(payload);

    await database.query(
        `INSERT INTO logs (franchiesCode,user,service,action,tableNames) VALUES (?,?,?,?,?)`,
        [franchiesCode, "Admin", "Expense", "add", pdata],
      );

    if (response.affectedRows > 0) {
      return res.status(200).json({
        message: "Expense added successfully",
      });
    }

    return res.status(500).json({
      message: "Failed to add expense",
    });
  } catch (error) {
    console.error("addExpense error:", error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllExpense = async (req, res) => {
  try {
    const franchiesCode = req.user.franchiesId;

    const { month, year } = req.query;

    // Pagination
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit) || 10, 1);
    const offset = (page - 1) * limit;

    // Get total records
    const [countResponse] = await database.query(
      `SELECT COUNT(*) AS total 
       FROM expenses
       WHERE franchiesCode = ?
       AND MONTH(COALESCE(date, created_at)) = ?
       AND YEAR(COALESCE(date, created_at)) = ?`,
      [franchiesCode, month, year]
    );

    const total = countResponse[0].total;

    // Get paginated expenses
    const [response] = await database.query(
      `SELECT * FROM expenses
       WHERE franchiesCode = ?
      AND MONTH(COALESCE(date, created_at)) = ?
      AND YEAR(COALESCE(date, created_at)) = ?
      ORDER BY COALESCE(date, created_at) DESC
       LIMIT ? OFFSET ?`,
      [franchiesCode, month, year, limit, offset]
    );

    return res.status(200).json({
      data: response.map((expense) => ({
        ...expense,
        date: expense.date ?? expense.created_at,
      })),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


// delete expense 

export const deleteExpense = async (req,res) =>{
  try {
    const {id} = req.query;
        const franchiesCode = req.user.franchiesId;

        const [[expresponse]] = await database.query(`SELECT * FROM expenses WHERE id = ?`,[id]);

 
        const pdata = JSON.stringify(expresponse);

    if(!id){
      return res.status(400).json({
        message:"id is required"
      })
    }

    const [response] = await database.query(`DELETE FROM expenses WHERE id = ?`,[id]);

 await database.query(
        `INSERT INTO logs (franchiesCode,user,service,action,tableNames) VALUES (?,?,?,?,?)`,
        [franchiesCode, "Admin", "Expense", "delete", pdata],
      );

    if(response.affectedRows > 0){
      return res.status(200).json({
        message:"deleted successfully"
      })
    }else{
        return res.status(400).json({
        message:"something went wrong"
      })
    }

  } catch (error) {
    return res.status(500).json({
      message:error.message
    })
  }
}