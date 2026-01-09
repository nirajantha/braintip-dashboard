import { Modal, Carousel, Tag } from "antd";
import { FaStar } from "react-icons/fa";

interface Props {
  open: boolean;
  onClose: () => void;
  product: any;
}

const ProductDetailModal = ({ open, onClose, product }: Props) => {
  if (!product) return null;
  console.log(product, "selected product");

  return (
    <Modal open={open} onCancel={onClose} footer={null} width={900} centered>
      <div className="grid grid-cols-2 gap-6">
        <Carousel autoplay>
          {product.images.map((img: string, index: number) => (
            <div key={index} className="flex justify-center">
              <img
                src={img}
                alt={product.title}
                className="h-[350px] object-contain"
              />
            </div>
          ))}
        </Carousel>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold">{product.title}</h2>
          <Tag color="blue">{product.category}</Tag>

          <p className="text-xl font-semibold">${product.price}</p>

          <div className="flex items-center gap-2">
            <FaStar className="text-yellow-400" />
            <span>{product.rating}</span>
          </div>

          <p className="text-gray-600">{product.description}</p>

          <p>
            <strong>Stock:</strong> {product.stock}
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default ProductDetailModal;
