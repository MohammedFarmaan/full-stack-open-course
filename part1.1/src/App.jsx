import Content from "./components/Content";
import Header from "./components/Header";

const App = ({ counter }) => {
  class Person {
    constructor(name, age) {
      console.log(this);
      this.name = name;
      this.age = age;
      console.log(`${this.name} why? you know you are ${this.age}`);
    }
  }
  const p = new Person("farmaan", 34);

  const course = {
    name: "Half Stack application development",
    parts: [
      {
        name: "Fundamentals of React",
        exercises: 10,
      },
      {
        name: "Using props to pass data",
        exercises: 7,
      },
      {
        name: "State of a component",
        exercises: 14,
      },
    ],
  };
  let total = course.parts.reduce((accumulate, part) => {
    return accumulate + part.exercises;
  }, 0);
  return (
    <div>
      <Header course={course.name} />
      {course.parts.map((part) => {
        return (
          <p key={part.name}>
            <Content content={part.name} totalContent={part.exercises} />
          </p>
        );
      })}
      <p>Number of exercises {total}</p>
      <h1>Counter: Please click me {counter}</h1>
    </div>
  );
};

export default App;
