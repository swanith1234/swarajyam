import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App userData={{"name":"swarajyam","emailId":"pidugubunny534@gmail.com","phoneNo":"937562927","projects":[{"title":"wlaskd","description":"s","technologies":["Angular"],"repoLink":"asda","_id":"689c10ccb98a0421b35d2a55"}],"resume":"","experiences":[{"companyName":"sri venkateswara university college of engineering","logo":"","role":"asd","description":"zxc","technologies":["React"],"duration":"2months","_id":"689c10ccb98a0421b35d2a56"}],"techStacks":["Angular"],"contactDetails":["www.github.com"],"codingProfiles":["www.leetcode.com"],"certifications":["ssdf"],"achievements":[{"title":"sdf","description":"x","_id":"689c10ccb98a0421b35d2a57"}],"about":"cx","profilePhoto":"http://res.cloudinary.com/dgthxi1sd/image/upload/v1755058332/evolumin/j04rczwrskmunqw29sqf.jpg","_id":"689c10ccb98a0421b35d2a54"}} />
  </StrictMode>,
)
