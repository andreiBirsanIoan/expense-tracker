# Project Plan: Expense Tracker

## 1. Initial idea

### 1.1 The problem

At the end of every month, I have the same problem: I often have little money left and I don't know where it went.

### 1.2 The solution

The solution to this problem is a web app where the user can record every expense and income, choose a category and see a summary of the month containing money balance, monthly income and expenses sorted by category.

### 1.3 The users

This expense tracker app is meant for students or anyone who wants to see exactly where their money goes.

### 1.4 What the app does not do

The app does not connect to any bank account and it does not offer financial advice and it only uses the data entered by the user. This is to keep the confidentiality of the user data.

### 1.5 Project goals

Within a few seconds of opening the app, a user should be able to add a new expense and see how their spending is distributed across categories for the current month. I will show this distribution with Material UI progress bars and summary cards instead of a chart library, because they are enough for this project and keep it simpler.

### 1.6 Why I chose this idea

I chose this idea because it solves a problem I have personally, so I know what a useful version of it should look like.

### 1.7 What I want to learn

Through this project, I want to practice form validation for numbers, working with arrays, calculating totals, building tables, and saving data in localStorage.

## 2. Scope

### 2.1 Must-have features

- The user can add, edit or delete a transaction.
- The amount field is validated: it is required, must be greater than 0 and can have at most 2 decimal places.
- The other form fields are also required (date, category, type).
- The user can se all transactions in a table with date, description, category, type, and amount.
- The user can filter transactions in by month, category, type and search text.
- The app calculates the balance, total income, total spending, and category totals from the list of transactions.
- The app shows a monthly summary with summary cards for each spending category.
- The user can open a detail view for a single transaction.
- All transactions are saved in localStorage and are still there after refreshing the page.
- The layout works on both mobile and desktop.

### 2.2 Optional

- Light and dark theme switch.
- Export filtered transactions to a CSV file.
- Monthly budget per category.
- Sorting the table by date or amount.

### 2.3 Deliberately left out

- Bank or card integration.
- Financial advice or predictions.
- User accounts, login, and passwords.
- Backend server or database (will follow as soon as possible).
- Recurring transactions.
- Multiple currencies (all amounts are in lei).
