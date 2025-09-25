import { memo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const Hero = () => {
    const { t } = useTranslation();
  
  return (
    <section id="/"  className="bg-gradient-to-r from-blue-50 to-blue-100 py-20">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            {t("hero.h1")} <span className="text-blue-600">{t("header.name")}</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            {t("hero.p")}
          </p>
          <div className="mt-6 flex gap-4 justify-center md:justify-start">
            <Link
              to="/products"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              {t("hero.button.button1")}
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
            >
              {t("hero.button.button2")}
            </Link>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default memo(Hero);
