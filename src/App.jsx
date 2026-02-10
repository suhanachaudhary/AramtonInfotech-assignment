
import './App.css'
import ErrorToast from './components/ErrorToast'
import InfoToast from './components/InfoToast'
import SuccessToast from './components/SuccessTost'
import WarningToast from './components/WarningToast'

function App() {

  return (
    <div className="py-16 px-16">

      <h1 className="text-center text-[42px] mb-6 font-bold">Notification Toaster..</h1>

      <div className="flex justify-evenly">
        <SuccessToast title="Success" msg="Thisis success Toaster" bg="green" sp="30px" />
        <SuccessToast title="Warning" msg="Thisis warning Toaster" bg="orange" sp="80px" />
        <SuccessToast title="Info" msg="Thisis info Toaster" bg="blue" sp="130px" />
        <SuccessToast title="Error" msg="Thisis error Toaster" bg="red" sp="180px" />

        {/* <WarningToast />
        <InfoToast />
        <ErrorToast /> */}
      </div>

    </div>
  )
}

export default App
