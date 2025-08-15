import React,{useState} from 'react'

export default function Body({ id, name, age,onDelete }) {
  return (
    <div>
      <span>Tên: {name} - Tuổi {age} </span>
      <button onClick={()=>onDelete(id)}>Xoá</button>
    </div>
  )
}
