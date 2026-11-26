# SpendWise - Interactive Budgeting Application

## Project Description

SpendWise is an interactive budgeting application
developed using HTML, CSS and JavaScript.

The application helps users manage their finances
by setting a budget, recording expenses and
monitoring their remaining balance.

## Improvements Made This Week

The following improvements were made to SpendWise:

1. Added an interactive budget-setting feature.
2. Added an expense form.
3. Added expense categories.
4. Added automatic calculation of total expenses.
5. Added a remaining balance display.
6. Added budget status messages.
7. Added the ability to delete expense records.
8. Improved the dashboard using CSS styling.

## How Conditionals Are Used

Conditional statements such as if, else if and else
are used to evaluate the user's financial situation.

For example:
- If the budget is zero, the application asks
  the user to set a budget.
- If expenses exceed the budget, a warning
  message is displayed.
- If 80% or more of the budget is spent,
  the application displays a warning.
- Otherwise, the application informs the user
  that they are managing their budget well.

## How Arrays Are Used

An array called expenses stores multiple
expense records.

Each expense contains:
- Expense name
- Expense amount
- Expense category

The push() method adds new expenses, while
the splice() method removes deleted expenses.

## How Loops Are Used

A for loop processes all expense records
to calculate the total expenses.

Another for loop displays all stored
expense records on the webpage.

## How the DOM Is Updated

DOM manipulation is used to update the
dashboard dynamically.

JavaScript updates:
- Total budget
- Total expenses
- Remaining balance
- Budget status
- Expense records

The textContent property displays updated
information directly on the webpage.

## How User Interactions Are Handled

Event listeners are used to respond to
user actions.

Examples include:
- Clicking the Set Budget button.
- Submitting the Add Expense form.
- Clicking the Delete button.

These events trigger JavaScript functions
that update the expense array and dashboard.

## Challenges Encountered and Solutions

1. Calculating total expenses:
   Solved by using a for loop to process
   all expense records.

2. Updating the dashboard:
   Solved by using DOM manipulation.

3. Managing multiple expenses:
   Solved by storing records in an array.

4. Handling invalid user input:
   Solved by using conditional statements
   to validate the entered information.

## Technologies Used

- HTML
- CSS
- JavaScript
- DOM Manipulation
- Event Listeners
- Arrays
- Loops
- Conditional Statements

## Conclusion

SpendWise demonstrates how JavaScript can
make a budgeting application interactive.

Users can set budgets, add expenses, monitor
their spending and delete expense records.

The project demonstrates the practical use
of JavaScript concepts 