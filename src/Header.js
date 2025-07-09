import React, { useState } from 'react'


// function App() {

//   }

const Header = ({ onSearch }) => {
  const [data, setData] = useState(null)
  function getData(val) {
    console.warn(val.target.value)
    setData(val.target.value)
  }

  const submitMe = () => {
    console.log("I am called")
    onSearch(data)
  }

  return (
    <div>
      <nav class="flex-div">
        {/* left */}
        <div class="nav-left">
          <img src="https://cdn.gtricks.com/2021/04/how-to-enable-youtube-dark-mode-on-pc-and-android-ios-1280x720.jpg" alt="1" />
        </div>
        {/* middle */}
        <div class="nav-middle">
          <div class="search">
            <input type="text" onChange={getData} placeholder="Search" />
          </div>
          <div class="search-logo">
            {/* <img src="https://i.pinimg.com/736x/fa/0e/7b/fa0e7b992eff03c576727e95c746005c.jpg" alt="2" /> */}
            <input type="button" onClick={submitMe} value="Search" />
          </div>
        </div>
        {/* right */}
        <div class="nav-right">
          <img src="data:image/png;base64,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" alt="" />
        </div>
      </nav>

    </div>
  )
}
// }

export default Header
