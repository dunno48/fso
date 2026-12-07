const Header = (props) => {
  return <h1>{props.course.name}</h1>
}

const Content = ({ parts }) => {
  return (
    <div>
      {parts.map(p => <Part key={p.name} part={p.name} exercises={p.exercises} />)}
    </div>
  )
}

const Part = ({ part, exercises }) => {
  return <p>{part} {exercises}</p>
}

const Total = ({ parts }) => {
  const total = parts.reduce((sum, part) => sum + part.exercises, 0)
  return <p><b>total of {total} exercises</b></p>
}

const Course = ({ course }) => {
  return (
    <div>
      <Header course={course} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  )
}

export default Course