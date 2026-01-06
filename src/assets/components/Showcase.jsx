
const Showcase = (props) => {
  return (
    <>
    <div className="showcase">
    <h1 className="showcase-title">{props.title}</h1>
    <p className="showcase-description">{props.description}</p>
    </div>
    </>
  )
}

export default Showcase