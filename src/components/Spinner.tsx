import "../Spinner.css"

type SpinnerProps = {
  
}

export default function Spinner({}:SpinnerProps) {
  return (
    <>
      <div className="spinner">
        <div className="cube1"></div>
        <div className="cube2"></div>
      </div>
    </>
  )
}