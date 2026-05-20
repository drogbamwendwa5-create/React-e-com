function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <p>This is a basic JSX file.</p>
    </div>
  );
}

export default App;function PageHeader({ eyebrow, title, text }) {
  return (
    <section className="page-header">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}

export default PageHeader
