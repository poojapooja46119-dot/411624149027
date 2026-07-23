// import First from './First.js'
// import Second from './Second.js'
// import Parent from './Parent.js';
// function App() {
//   return (
//     <>
//     <Parent/>
//     <Second/>
//     <First/>
//     </>

//   );
// }

// export default App;

// import Page from './Pages/Page.js'
// export default function App(){
//   return (
//     <>
//     <Page/>
//     </>
//   )
// }

const fruits = ["Apples","Banana","Orange"];
function App(){
  return (
    <div>
      {fruits.map((fruit) => (
        <p key = {fruit}>{fruit}</p>
      ))}
    </div>
  );


}
export default App;
