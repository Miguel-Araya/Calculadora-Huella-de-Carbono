import NavBar from './Components/NavBar'
import { Route } from 'wouter'
import PagePrincipal from './Pages/PagePrincipal'
import PageLogin from './Pages/PageLogin'
import PageRegister from './Pages/PageRegister'
import PageQuestionOneGeneral from './Pages/PageQuestionOneGeneral'
import PageEnergyQuestion1 from './Pages/Energy/PageEnergyQuestion1'
import PageEnergyQuestion2 from './Pages/Energy/PageEnergyQuestion2'
import PageEnergyQuestion3 from './Pages/Energy/PageEnergyQuestion3'
import PageEnergyQuestion4 from './Pages/Energy/PageEnergyQuestion4'
import PageEnergyQuestion5 from './Pages/Energy/PageEnergyQuestion5'
import PageEnergyQuestion6 from './Pages/Energy/PageEnergyQuestion6'
import PageEnergyQuestion7 from './Pages/Energy/PageEnergyQuestion7'
import PageEnergyQuestion8 from './Pages/Energy/PageEnergyQuestion8'
import PageEnergyQuestion9 from './Pages/Energy/PageEnergyQuestion9'
import PageEnergyQuestion10 from './Pages/Energy/PageEnergyQuestion10'
import PageConsumptionQuestion1 from './Pages/Consumption/PageConsumptionQuestion1'
import PageConsumptionQuestion2 from './Pages/Consumption/PageConsumptionQuestion2'
import PageConsumptionQuestion3 from './Pages/Consumption/PageConsumptionQuestion3'
import PageConsumptionQuestion4 from './Pages/Consumption/PageConsumptionQuestion4'
import PageConsumptionQuestion5 from './Pages/Consumption/PageConsumptionQuestion5'
import PageConsumptionQuestion6 from './Pages/Consumption/PageConsumptionQuestion6'
import PageConsumptionQuestion7 from './Pages/Consumption/PageConsumptionQuestion7'
import PageConsumptionQuestion8 from './Pages/Consumption/PageConsumptionQuestion8'
import PageWasteTypesQuestion1 from './Pages/Waste/PageWasteTypesQuestion1'
import PageWasteSeparationQuestion2 from './Pages/Waste/PageWasteSeparationQuestion2'
import PageWasteFoodQuestion3 from './Pages/Waste/PageWasteFoodQuestion3'
import PageWasteCompostingQuestion4 from './Pages/Waste/PageWasteCompostingQuestion4'
import TotalConsumption from './Pages/TotalConsumption'
import PageUpdate from './Pages/PageUpdate'
import PageHistorial from './Pages/PageHistorial'
import PageTips from './Pages/PageTips'
import './App.css'
import { AuthProvider } from "./Pages/AuthContext";
function App() {
  return (
    <>
     <AuthProvider>
      <NavBar />
      <Route path="/" component={PagePrincipal} />
      <Route path="/home" component={PagePrincipal} />
      <Route path="/login" component={PageLogin} />
      <Route path="/register" component={PageRegister} />
      <Route path="/generalquestion" component={PageQuestionOneGeneral} />
      <Route path="/energyQuestion1" component={PageEnergyQuestion1} />
      <Route path="/energyQuestion2" component={PageEnergyQuestion2} />
      <Route path="/energyQuestion3" component={PageEnergyQuestion3} />
      <Route path="/energyQuestion4" component={PageEnergyQuestion4} />
      <Route path="/energyQuestion5" component={PageEnergyQuestion5} />
      <Route path="/energyQuestion6" component={PageEnergyQuestion6} />
      <Route path="/energyQuestion7" component={PageEnergyQuestion7} />
      <Route path="/energyQuestion8" component={PageEnergyQuestion8} />
      <Route path="/energyQuestion9" component={PageEnergyQuestion9} />
      <Route path="/energyQuestion10" component={PageEnergyQuestion10} />
      <Route path="/consumption1" component={PageConsumptionQuestion1} />
      <Route path="/consumption2" component={PageConsumptionQuestion2} />
      <Route path="/consumption3" component={PageConsumptionQuestion3} />
      <Route path="/consumption4" component={PageConsumptionQuestion4} />
      <Route path="/consumption5" component={PageConsumptionQuestion5} />
      <Route path="/consumption6" component={PageConsumptionQuestion6} />
      <Route path="/consumption7" component={PageConsumptionQuestion7} />
      <Route path="/consumption8" component={PageConsumptionQuestion8} />
      <Route path="/waste1" component={PageWasteTypesQuestion1}/>
      <Route path="/waste2" component={PageWasteSeparationQuestion2}/>
      <Route path="/waste3" component={PageWasteFoodQuestion3}/>
      <Route path="/waste4" component={PageWasteCompostingQuestion4}/>
      <Route path="/totalConsumption" component={TotalConsumption}/>
      <Route path="/update" component={PageUpdate} />
      <Route path="/historial" component={PageHistorial} />
      <Route path="tips" component={PageTips} />
      </AuthProvider>
    </>
  )
}

export default App
