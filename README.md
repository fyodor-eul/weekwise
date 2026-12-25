# WeekWise

A weekly budget tracker for students.

Name: Thiha Htoo Zin
Student ID: 2503066I
Class: PC04

## How to run

You need Node.js and two terminals.

Terminal 1 (sample data):

```
cd weekwise-server
npm install
npx json-server --watch db.json --port 5050
```

Terminal 2 (app):

```
cd weekwise-frontend
npm install
npm run dev
```

Then open http://localhost:5173

## Sample accounts

| Email | Password |
|---|---|
| alex@email.com | alex1234 |
| mei@email.com | mei12345 |

You can also sign up for a new account.

## Notes

- The sample expenses cover 21 Dec 2026 to 17 Jan 2027. The app shows the current week only.
- Refreshing the page logs you out, because this version uses a mock login.
