import logo from './logo.svg';
import './App.css';
import Header from './Header';
import Main_menu from './Main_menu';
import youtubeApi from './api/youtube'
import Search from './Search';
import VideoList from './VideoList';
// import React, { useState } from 'react'
import React from 'react'



//let name = "sachitr";

//   const[data,setData]=useState(null)
//  function getData(val)
//     {
//       console.warn(val.target.value)
//       setData(val.target.value)
//     }

export default class App extends React.Component {

  state ={
    videoMetaInfo:[],
    selectedVideoId:null
  }

  onSearch = async keyword =>{
    const response = await youtubeApi.get("/search",{
      params:{
        q:keyword
      }
    })
      // console.log(response)
      
      this.setState({
        videoMetaInfo:response.data.items,
        selectedVideoId:response.data.items[0].id.videoId
      })
      console.log(this.state)
  };

  onVideoSelected = videoId => {
    this.setState({
      selectedVideoId:videoId
    })
    console.log(this.state)
  }

  render() {
    return (
      <>
        <Header onSearch={this.onSearch}  />
        {/* <Main_menu /> */}
        {/* <Search onSearch={this.onSearch} /> */}
        <VideoList onVideoSelected={this.onVideoSelected}
        data={this.state.videoMetaInfo}/>


      </>
    );
  }


}



// export default App;
