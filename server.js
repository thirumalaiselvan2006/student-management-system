const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "student_management",
    port: Number(process.env.DB_PORT || 3306)
});
app.listen(process.env.PORT || 5000, "0.0.0.0", () => {
    console.log("Server running on port " + (process.env.PORT || 5000));
});
