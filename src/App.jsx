import { RecoilRoot, useRecoilValue, useRecoilState } from 'recoil'
import { jobAtom, messsageAtom, networkAtom, notificationAtom } from './atom'
import './App.css'

function App() {
  return (
    <RecoilRoot>
      <MainApp />
    </RecoilRoot>
  )
}

function MainApp() {
  const networkNotifiactionCount = useRecoilValue(networkAtom)
  const jobAtomCount = useRecoilValue(jobAtom)
  const messageAtomCount = useRecoilValue(messsageAtom)
  const NotifiactionsAtomCount = useRecoilValue(notificationAtom)
  const totalNotificationCount = networkNotifiactionCount + jobAtomCount + NotifiactionsAtomCount + messageAtomCount ;

  return (
    <>
      <button>Home</button>
      <button>
        My network ({networkNotifiactionCount >= 100 ? "99+" : networkNotifiactionCount})
      </button>
      <button>Job ({jobAtomCount})</button>
      <button>Messaging ({messageAtomCount})</button>
      <button>Notifications ({NotifiactionsAtomCount})</button>

      
      <button>
        Me({totalNotificationCount})
      </button>
    </>
  )
}

export default App
