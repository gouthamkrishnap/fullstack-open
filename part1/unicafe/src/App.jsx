import { useState } from 'react'

const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

const StatisticLine = ({text, value}) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  )
}

const Statistics = (props) => {
  const total = computeTotal(props)
  if (total === 0) {
    return (
      <p>No feedback given</p>
    )
  }

  const avg = computeAvg(props, total)
  const positive = computePositive(props.good, total)

  return (
    <div>
      <table>
        <tbody>
          <StatisticLine text='good' value={props.good}/>
          <StatisticLine text='neutral' value={props.neutral}/>
          <StatisticLine text='bad' value={props.bad}/>
          <StatisticLine text='total' value={total}/>
          <StatisticLine text='average' value={avg}/>
          <StatisticLine text='positive' value={`${positive}%`}/>
        </tbody>
      </table>
    </div>
  )
}

const computeTotal = (props) => props.good + props.neutral +props.bad
const computeAvg = (props, total) => (props.good*1 + props.neutral*0 +props.bad*-1) / total
const computePositive = (good, total) => (good/total)*100

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGood = () => {
    setGood(good+1)
  } 
  const handleNeutral = () => {
    setNeutral(neutral+1)
  } 
  const handleBad = () => {
    setBad(bad+1)
  } 

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={handleGood} text='good'/>
      <Button onClick={handleNeutral} text='neutral'/>
      <Button onClick={handleBad} text='bad'/>
      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad}/>
    </div>
  )
}

export default App