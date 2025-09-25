import { memo } from "react";
import { useTranslation } from "react-i18next";

const Product = () => {
  const { t } = useTranslation();

  const products = [
    { id: 1, name: t("product.item1"), description: t("product.desc1") },
    { id: 2, name: t("product.item2"), description: t("product.desc2") },
    { id: 3, name: t("product.item3"), description: t("product.desc3") },
    { id: 4, name: t("product.item4"), description: t("product.desc4") },
    { id: 5, name: t("product.item5"), description: t("product.desc5") },
    { id: 6, name: t("product.item6"), description: t("product.desc6") },
  ];
  
  return (
    <section id="/products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-10 text-center">
          {t("header.product")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products?.map((product) => (
            <div key={product.id} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-600">{product.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Product);
