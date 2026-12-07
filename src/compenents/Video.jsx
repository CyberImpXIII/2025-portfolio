const VideoElement = (title, description, videoSRC, link)=>{
    <>
        link && <a href={link} target="_blank" rel="noopener noreferrer" class="project_project__CKzcQ js-el">
            <div class="project_asset__8WO0X">
                <video class="project_video__DH1eC" src={videoSRC} loop="" preload="none" playsinline="">
                </video>
            </div>
            <div class="project_meta___MI6O">
                <span>{title}</span>
                <p>{description}</p>
            </div>
        link && </a>
    </>
}

export default VideoElement