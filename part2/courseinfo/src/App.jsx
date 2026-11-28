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

const Courses = ({courses}) => 
  courses.map(course =>
    <Course key={course.id} course={course}/>
  )

const App = () => { 
  const courses = [
    {
      name: 'Half Stack application development',
      id: 1,
      parts: [
        {
          name: 'Fundamentals of React',
          exercises: 10,
          id: 1
        },
        {
          name: 'Using props to pass data',
          exercises: 7,
          id: 2
        },
        {
          name: 'State of a component',
          exercises: 14,
          id: 3
        },
        {
          name: 'Redux',
          exercises: 11,
          id: 4
        }
      ]
    }, 
    {
      name: 'Node.js',
      id: 2,
      parts: [
        {
          name: 'Routing',
          exercises: 3,
          id: 1
        },
        {
          name: 'Middlewares',
          exercises: 7,
          id: 2
        }
      ]
    }
  ]


  return <Courses courses={courses} />
}

export default App