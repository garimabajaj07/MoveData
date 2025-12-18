import React, { useState } from 'react'
import './App.css'

export default function Box() {

  const boxData = [
    { id: '1', data: "item1" },
    { id: '2', data: "item2" },
    { id: '3', data: "item3" },
    { id: '4', data: "item4" }
  ]

  const [content, setContent] = useState(boxData)
  const [moveRight, setMoveRight] = useState([])
  const [checked, setChecked] = useState([])

  function handleCheck(id) {
    const findId = checked.find(item => item === id)

    if (!findId) {
      setChecked([...checked, id])
    } else {
      const temp = checked.filter(item => item !== id) //to delete//
      setChecked(temp)
    }
  }

  function handleMoveRight() {
    let selected = []
    let remaining = []

    content.forEach(item => {
      const findId = checked.find(id => id === item.id)
      if (findId) {
        selected.push(item)
      } else {
        remaining.push(item)
      }
    })

    setMoveRight([...moveRight, ...selected])
    setContent(remaining)
    setChecked([])
  }

  function handleMoveLeft() {
    let selected = []
    let remaining = []

    moveRight.forEach(item => {
      const findId = checked.find(id => id === item.id)
      if (findId) {
        selected.push(item)
      } else {
        remaining.push(item)
      }
    })

    setContent([...content, ...selected])
    setMoveRight(remaining)
    setChecked([])
  }

  return (
    <div className="wrapper">

      {/* LEFT BOX */}
      <div className="box">
        {content.map(obj => (
          <li key={obj.id}>
            <input
              type="checkbox"
              onClick={() => handleCheck(obj.id)}
            />
            <span>{obj.data}</span>
          </li>
        ))}
      </div>

      {/* BUTTONS */}
      <div className="buttons">
        <button onClick={handleMoveLeft}>Left</button>
        <button onClick={handleMoveRight}>Right</button>
      </div>

      {/* RIGHT BOX */}
      <div className="box">
        {moveRight.map(obj => (
          <li key={obj.id}>
            <input
              type="checkbox"
              onClick={() => handleCheck(obj.id)}
            />
            <span>{obj.data}</span>
          </li>
        ))}
      </div>

    </div>
  )
}
