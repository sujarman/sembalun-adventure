
import Image from "next/image";
import fs from "fs";
import path from "path";

export default function GalleryPage() {
  const galleryPath = path.join(process.cwd(), "public", "gallery");

  const files = fs.readdirSync(galleryPath).filter((file) =>
    /\.(jpg|jpeg|png|webp)$/i.test(file)
  );

  return (
    <main className="gallery-page">
      <div className="gallery-heading">
        <h1>Our Photo Gallery</h1>
        <p>Beautiful moments and unforgettable experiences in Sembalun.</p>
      </div>

      <div className="gallery-grid">
        {files.map((file) => (
          <div className="gallery-item" key={file}>
            <Image
              src={`/gallery/${file}`}
              alt="Sembalun Adventure Gallery"
              width={600}
              height={450}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
