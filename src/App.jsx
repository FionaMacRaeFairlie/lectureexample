import FancyText from './components/FancyText.jsx';
import InspirationGenerator from './components/InspirationGenerator.jsx';
import Copyright from './components/Copyright.jsx';


export default function App() {
  return (
    <div className="mx-auto flex max-w-xl items-center gap-x- rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
      <FancyText title text="Get Inspired App" />
      <div className="max-w-3xl items-center rounded overflow-hidden shadow-lg">
        <InspirationGenerator>
          <Copyright year={2025} />
        </InspirationGenerator>
      </div>
    </div>
  );

}
