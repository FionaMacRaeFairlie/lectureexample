export default function FancyText({title, text}) {
    return title
      ? <div className="titleFont">{text}</div>
      : <p className="textFont">{text}</p>
      
  }
  