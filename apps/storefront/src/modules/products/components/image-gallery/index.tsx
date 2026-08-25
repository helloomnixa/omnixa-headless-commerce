import { HttpTypes } from "@medusajs/types"
import { Container, clx } from "@modules/common/components/ui"
import Image from "next/image"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 small:grid-cols-2">
      {images.map((image, index) => (
        <Container
          key={image.id}
          className={clx(
            "group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-[#e2ddd4] bg-[#efeae1] p-0 shadow-none",
            index === 0 && "small:col-span-2 small:aspect-[16/11]"
          )}
          id={image.id}
        >
          {!!image.url && (
            <Image
              src={image.url}
              priority={index <= 1}
              className="absolute inset-0 object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              alt={`Product image ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 65vw"
            />
          )}
        </Container>
      ))}
    </div>
  )
}

export default ImageGallery