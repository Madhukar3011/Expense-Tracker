import React from 'react'
import ExpenseItem from './ExpenseItem'
import './ExpenseList.css'

const ExpenseList = ({expenses, onDelete}) => {

if(expenses.length === 0){
      return <p style={{textAlign : 'center' , color: '#888'}}>No Expenses Yet</p>
    }

  return (
    <div className='container'>

        <div className='box2'>
          {expenses.map((item) => (
            <ExpenseItem  key={item.id} item = {item} onDelete={onDelete}/>
        ))}
        </div>
        
    </div>
  )
}

export default ExpenseList