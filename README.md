# gmc-mongodb-crud

MongoDB CRUD checkpoint on the `contact` database and `contactlist` collection.

## Files

- `queries.mongosh.js` — `mongosh` commands for every step
- `run.js` — Node.js script using the `mongodb` driver to run all steps end-to-end
- `screenshots/` — Captured outputs from running the commands against MongoDB 8.2.6

## Run Locally

If you have MongoDB running locally on `mongodb://127.0.0.1:27017`:

```bash
npm install
npm start
```

Or run the commands directly in `mongosh` from `queries.mongosh.js`.

## Screenshots

### 1. Create database/collection, insert documents, and display all contacts

![Setup, insert, and find all](./screenshots/01-setup-and-insert.png)

### 2. Find one contact by ID, age > 18, and age > 18 with "ah"

![Find by ID and age filters](./screenshots/02-read-and-filters.png)

### 3. Update "Kefi Seif" to "Kefi Anis", delete age < 5, and display final list

![Update, delete, and final list](./screenshots/03-update-delete-final.png)
