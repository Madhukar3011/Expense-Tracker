import React, { useRef, useState } from 'react'
import './ExpenseTracker.css'

const ExpenseTracker = ({onAddExpense}) => {

    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState('')
    const titleRef  = useRef();

  const handleSubmit = (e) => {
        e.preventDefault()

        if(!title || !amount ) return  alert(" Please fill all fields !") 

        const newExpense = {
          id: Date.now(),
          title,
          amount: parseFloat(amount)
        }

        onAddExpense(newExpense)
        setTitle('')
        setAmount('')
        titleRef.current.focus()
  }


  return (
    <div className='container'>
        <div className='box'>
        <form  onSubmit={handleSubmit}>
            <input type="text" 
            placeholder='Expense Title' 
            className='title' 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            ref={titleRef}/>
            <input type="number" 
            placeholder='Amount ₹' 
            className='amount' 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}/>
            <button type='submit'className='add' >Add Expense</button>
        </form>
        </div>
    </div>
  )
}

export default ExpenseTracker