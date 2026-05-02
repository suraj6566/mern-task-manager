# MERN Interview Theory Answers

## 1. How would you scale a MERN application?

If the number of users increases, I would:

* Use multiple servers (horizontal scaling)
* Optimize database queries using indexing
* Write efficient backend code to improve response time
* Avoid unnecessary data fetching to reduce load

---

## 2. Pros and Cons of MongoDB for relational data

### Pros:

* Flexible schema (easy to change structure)
* Good performance for large data
* Works well with JSON-based applications

### Cons:

* Not as strong as SQL for relationships (joins)
* Data duplication can happen
* Complex relations are harder to manage

---

## 3. Fix the code and explain the issue

### Issue:

If the user is not found, it will cause an error because there is no null check.

### Fixed code:

app.get('/user/:id', async (req, res) => {
const user = await User.findById(req.params.id);

if (!user) {
return res.status(404).send("User not found");
}

res.send(user.name);
});

---

## 4. How does React rendering work?

When state updates:

* React re-renders the component
* It updates the Virtual DOM
* Compares it with the previous version
* Only the changed parts are updated in the real DOM

---

## 5. Display table from JSON

```jsx id="8fd3lk"
const data = [
  { id: 1, name: "Amit", email: "amit@example.com" },
  { id: 2, name: "Sara", email: "sara@example.com" }
];

function Table() {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {data.map((user) => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

---

## 6. Difference between PUT and PATCH

* PUT: Updates the entire resource (full update)
* PATCH: Updates only specific fields (partial update)
