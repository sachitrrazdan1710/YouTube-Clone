import React from "react";
import './App.css';
function selectVideo(videoIdObj, onVideoSelected) {
  onVideoSelected(videoIdObj.videoId);
}
// function getCss(imageurl) {
//   const _styles = {
//     backgroundImage: `url(${imageurl})`,
//     backgroundSize: "cover",
//     backgroundPosition: "center center",
//     height: "180px",
//     position: "relative"
//   };
//   return _styles;
// }
function constructVideoTitles(vidoesData, onVideoSelected) {
  return vidoesData.map(({ snippet, id }, index) => {
    console.log(id)
    const embedUrl = `https://www.youtube.com/embed/${id?.videoId}`
    return (
      <>




        {/* <div
        className="video"
        key={index}
        onClick={() => selectVideo(id, onVideoSelected)}>
        <div style={getCss(snippet.thumbnails.high.url)} key={index} />
        <p className="title">{snippet.title}</p>
      </div> */}


        <div className="vid-list">
          {/* <img src={snippet.thumbnails.high.url} className="thumbnail" /> */}

          <iframe className="video-player" src={embedUrl} allow='autoplay;
 encrypted-media' allowFullScreentitle='video' />


          <div className="flex-div">
            {/* <!-- <img src="https://i.ytimg.com/vi/QsteodCFhYo/hqdefault.jpg"> --> */}
            <div class="vid-info">
              <p className="title">{snippet.title}</p>
            </div>
          </div>
        </div>
      </>

    );
  });
}
const Video = ({ data, onVideoSelected }) => {
  return <div class="list-container">{constructVideoTitles(data, onVideoSelected)}</div>;
};

export default Video;