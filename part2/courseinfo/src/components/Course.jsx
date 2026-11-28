const Header = ({name}) => <h1> {name} </h1>

const Content = ({parts}) => {
  return (
    <ul>
    {parts.map(part => <Part key={part.id} part={part}/>)} 
    </ul>
  )
}

const Part = ({part}) => <li> {part.name} {part.exercises} </li>

const Total = ({parts}) => {
  return (
    <p>total of {computeTotal(parts)} exercises</p>
  )
}

const computeTotal = (parts) => parts.reduce((s, p) => s+p.exercises,0)

const Course = ({course}) => {
  return (
    <div>
      <Header name={course.name}/> 
      <Content parts={course.parts}/>
      <Total parts={course.parts}/>
    </div>
  )
}

export default Course