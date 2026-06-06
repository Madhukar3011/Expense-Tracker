import React, { useEffect, useState } from 'react'
import './App.css'
import ExpenseTracker from './ExpenseTracker'
import ExpenseList from './ExpenseList'

const App = () => {

const [expenses, setExpenses] = useState(() => {
  const saved = localStorage.getItem('expenses')
  return saved ? JSON.parse(saved) : []
})

useEffect(() => {
  localStorage.setItem("expenses",JSON.stringify(expenses))
})

const addExpense = (expense) => {
  setExpenses((prev) => [...prev, expense])
}

const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id != id))
}

const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0)

// localStorage.clear(),sessionStorage.clear() 
  //localStorage.setItem('user','Deepak')
  //localStorage.removeItem('loglevel')
// const user = localStorage.getItem('user')


//  const user = {
//   username: 'Deepak',
//   age:20,
//   city: 'Varanasi'
//  }

// localStorage.setItem('user', JSON.stringify(user))

// const user = JSON.parse(localStorage.getItem('user'))

// console.log(user)


  return (
    < div >
    <h2>💵 Expense Tracker</h2>
    <ExpenseTracker onAddExpense = {addExpense}/>
    <h3 className='total'>Total Expense : ₹{totalExpenses.toFixed(2)} </h3>
    <ExpenseList expenses = {expenses} onDelete = {deleteExpense}/>
    </div>
  )
}

export default App