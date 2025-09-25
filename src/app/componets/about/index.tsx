import { memo } from "react";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation()
  return (
    <section id="/about" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">
          {t("about.title")}
        </h2>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-6">
          {t("about.desc")}
        </p>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
          {t("about.desc2")}
        </p>
      </div>
    </section>
  );
};

export default memo(About);
