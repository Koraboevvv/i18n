import { memo} from "react";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation()

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">
          {t("contact.title")}
        </h2>
        <p className=" text-center text-gray-700 text-lg md:text-xl mb-6">
          {t("contact.desc")}
        </p>


      </div>
    </section>
  );
};

export default memo(Contact);
