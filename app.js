import express from "express";
import employees from "#db/employees";

const app = express();

app.get("/", (req, res, next) => {
  res.send(`Hello employees!`);
});

app.get("/employees", (req, res, next) => {
  res.send(employees);
});

app.get("/employees/random", (req, res, next) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

app.get("/employees/:id", (req, res, next) => {
  const { id } = req.params;
  const maybeNumber = parseInt(id);

  if (isNaN(maybeNumber)) {
    return res.status(404).send("There is no employee with that id");
  }

  const employee = employees.find((emp) => emp.id === maybeNumber);

  if (!employee) {
    res.status(404).send("There is no employee with that id");
  } else {
    res.status(200).json(employee);
  }
});

export default app;
