const images = [
  "https://picsum.photos/600/400?1",
  "https://picsum.photos/600/400?2",
  "https://picsum.photos/600/400?3",
  "https://picsum.photos/600/400?4",
  "https://picsum.photos/600/400?5",
  "https://picsum.photos/600/400?6",
  "https://picsum.photos/600/400?7",
  "https://picsum.photos/600/400?8",
];

function ImageGallery() {
  return (
    <div>
      {" "}
      <h2>Galeria de Imagens</h2>{" "}
      <div className="gallery">
        {" "}
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Imagem ${index}`}
            width="600"
            height="400"
          />
        ))}{" "}
      </div>{" "}
    </div>
  );
}
export default ImageGallery;
