import './App.css'
import ChartContainer from './components/ChartContainer'
import Header from './components/Header'
import Footer from './components/Footer'

import chartsData from './utils/parseChartData'

function App() {

  return (
    <>
    <Header />
      <main>
        { chartsData.map((chart, i) => (
          <ChartContainer key={i} chart={chart} />
        ))}
      </main>
      <Footer />
    </>
  )
}

export default App
