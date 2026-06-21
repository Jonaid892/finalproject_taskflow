function About() {
  return (
    <div className="page about-page">
      <h1>About TaskFlow</h1>
      <p>
        TaskFlow is a beginner-friendly task manager built with React. It demonstrates core
        React concepts like reusable components, hooks (useState, useEffect, useContext, and a
        custom hook), the Context API, and client-side routing with React Router.
      </p>
      <h2>Built With</h2>
      <ul>
        <li>React 18</li>
        <li>React Router v6</li>
        <li>Vite</li>
        <li>Context API for dark/light theming</li>
        <li>A custom useLocalStorage hook for persistence</li>
      </ul>
    </div>
  )
}

export default About
